import { useCallback, useMemo } from 'react';
import { VaultResource } from '../../domain/types';

interface UseResourceOrderingOptions {
  resources: VaultResource[];
  resourceOrder: string[];
  saveResourceOrder: (resourceIds: string[]) => Promise<void>;
}

export function useResourceOrdering({
  resources,
  resourceOrder,
  saveResourceOrder
}: UseResourceOrderingOptions) {
  const orderedResources = useMemo(() => {
    const orderIndex = new Map(resourceOrder.map((id, index) => [id, index]));
    return [...resources].sort((left, right) =>
      (orderIndex.get(left.id) ?? Number.MAX_SAFE_INTEGER) -
      (orderIndex.get(right.id) ?? Number.MAX_SAFE_INTEGER)
    );
  }, [resources, resourceOrder]);

  const moveResource = useCallback((resourceId: string, targetId: string) => {
    if (resourceId === targetId) return;

    const nextOrder = orderedResources.map((resource) => resource.id);
    const from = nextOrder.indexOf(resourceId);
    const to = nextOrder.indexOf(targetId);
    if (from < 0 || to < 0) return;

    nextOrder.splice(to, 0, nextOrder.splice(from, 1)[0]);
    void saveResourceOrder(nextOrder);
  }, [orderedResources, saveResourceOrder]);

  return { orderedResources, moveResource };
}
