import { useCallback, useLayoutEffect, useMemo, useRef } from 'react';
import type { RefObject } from 'react';
import { VaultResource } from '../../domain/types';

interface UseResourceOrderingOptions {
  resources: VaultResource[];
  allResources: VaultResource[];
  resourceOrder: string[];
  saveResourceOrder: (resourceIds: string[]) => Promise<void>;
  gridRef: RefObject<HTMLDivElement | null>;
}

export function useResourceOrdering({
  resources,
  allResources,
  resourceOrder,
  saveResourceOrder,
  gridRef
}: UseResourceOrderingOptions) {
  const previousRectsRef = useRef<Map<string, DOMRect> | null>(null);
  const orderedAllResources = useMemo(() => {
    const orderIndex = new Map(resourceOrder.map((id, index) => [id, index]));
    return [...allResources].sort((left, right) =>
      (orderIndex.get(left.id) ?? Number.MAX_SAFE_INTEGER) -
      (orderIndex.get(right.id) ?? Number.MAX_SAFE_INTEGER)
    );
  }, [allResources, resourceOrder]);

  const visibleIds = useMemo(() => new Set(resources.map((resource) => resource.id)), [resources]);
  const orderedResources = useMemo(
    () => orderedAllResources.filter((resource) => visibleIds.has(resource.id)),
    [orderedAllResources, visibleIds]
  );

  const moveResource = useCallback(async (resourceId: string, targetIndex: number) => {
    const fromIndex = orderedResources.findIndex((resource) => resource.id === resourceId);
    if (fromIndex < 0 || orderedResources.length < 2) return;

    const destination = Math.max(0, Math.min(targetIndex, orderedResources.length - 1));
    if (fromIndex === destination) return;

    const nextVisibleOrder = orderedResources.map((resource) => resource.id);
    nextVisibleOrder.splice(fromIndex, 1);
    nextVisibleOrder.splice(destination, 0, resourceId);

    const visibleSet = new Set(nextVisibleOrder);
    let visibleIndex = 0;
    const nextOrder = orderedAllResources.map((resource) =>
      visibleSet.has(resource.id) ? nextVisibleOrder[visibleIndex++] : resource.id
    );

    const grid = gridRef.current;
    previousRectsRef.current = grid
      ? new Map(Array.from(grid.querySelectorAll<HTMLElement>('[data-resource-id]'), (cell) => [
          cell.dataset.resourceId!,
          cell.getBoundingClientRect()
        ]))
      : null;

    try {
      await saveResourceOrder(nextOrder);
    } catch (error) {
      previousRectsRef.current = null;
      throw error;
    }
  }, [gridRef, orderedAllResources, orderedResources, saveResourceOrder]);

  useLayoutEffect(() => {
    const previousRects = previousRectsRef.current;
    if (!previousRects) return;
    previousRectsRef.current = null;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const cells = gridRef.current?.querySelectorAll<HTMLElement>('[data-resource-id]') ?? [];
    for (const cell of cells) {
      const previous = previousRects.get(cell.dataset.resourceId ?? '');
      if (!previous) continue;

      const current = cell.getBoundingClientRect();
      const x = previous.left - current.left;
      const y = previous.top - current.top;
      if (x === 0 && y === 0) continue;

      const animation = cell.animate(
        [
          { transform: `translate3d(${x}px, ${y}px, 0)` },
          { transform: 'translate3d(0, 0, 0)' }
        ],
        { duration: 180, easing: 'cubic-bezier(.22, .75, .25, 1)' }
      );
      animation.onfinish = () => animation.cancel();
    }
  }, [gridRef, orderedResources]);

  return { orderedResources, moveResource };
}
