import type { CSSProperties, HTMLAttributes, ReactNode, Ref } from 'react';
import { getCardRule, type CardLayoutRule } from '../../constants/cardLayoutRules';
import { getCardSizing, type CardSizing, type CardSizingInput } from '../../utils/cardSizing';

interface AdaptiveCardGridProps<T extends { id: string }> {
  items: T[];
  cols: number;
  renderCard: (item: T, rule: CardLayoutRule, sizing: CardSizing) => ReactNode;
  gridRef?: Ref<HTMLDivElement>;
  gridProps?: HTMLAttributes<HTMLDivElement> & {
    'data-columns'?: number;
    'data-rows'?: number;
    'data-arranging'?: boolean;
  };
}
export function AdaptiveCardGrid<T extends { id: string }>({ items, cols, renderCard, gridRef, gridProps }: AdaptiveCardGridProps<T>) {
  const rule = getCardRule(cols);
  const pills: Array<{ item: T; sizing: CardSizing }> = [];
  const cards: Array<{ item: T; sizing: CardSizing }> = [];
  items.forEach((item) => {
    const sizing = getCardSizing(item as T & CardSizingInput, cols);
    (sizing.asCompactPill ? pills : cards).push({ item, sizing });
  });
  const variables = {
    '--grid-cols': cols, '--tile-pad': rule.padPx + 'px', '--tile-radius': rule.radiusPx + 'px',
    '--tile-title-size': rule.titleSizePx + 'px', '--tile-title-lines': rule.titleLines,
    '--tile-body-lines': rule.bodyLines, '--tile-code-lines': rule.codeLines,
    '--adaptive-grid-gap': rule.gapPx + 'px', '--adaptive-image-aspect': rule.imageAspect
  } as CSSProperties;
  return <div className="vault-adaptive-workspace" data-grid-preset={rule.preset}>
    {pills.length > 0 && <div className="vault-resource-pills" aria-label="Ghi chú ngắn">
      {pills.map(({ item, sizing }) => <div key={item.id} className="vault-resource-pill-cell">{renderCard(item, rule, sizing)}</div>)}
    </div>}
    <div {...gridProps} ref={gridRef} className={'vault-resource-grid ' + (gridProps?.className ?? '')}
      style={{ ...variables, ...gridProps?.style }} data-layout-mode="grid" data-grid-preset={rule.preset}>
      {cards.map(({ item, sizing }) => <div key={item.id} className="vault-resource-grid-cell"
        data-card-size={sizing.size} style={{ gridColumn: 'span ' + sizing.colSpan }}>
        {renderCard(item, rule, sizing)}
      </div>)}
    </div>
  </div>;
}
