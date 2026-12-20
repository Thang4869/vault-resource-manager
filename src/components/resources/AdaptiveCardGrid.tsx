import type { CSSProperties, HTMLAttributes, ReactNode, Ref } from 'react';
import { getCardRule, type CardLayoutRule } from '../../constants/cardLayoutRules';
interface AdaptiveCardGridProps<T extends {id:string}>{
 items:T[]; cols:number; renderCard:(item:T,rule:CardLayoutRule)=>ReactNode;
 gridRef?:Ref<HTMLDivElement>; gridProps?:HTMLAttributes<HTMLDivElement> & {
  'data-columns'?:number; 'data-rows'?:number; 'data-arranging'?:boolean;
 };
}
export function AdaptiveCardGrid<T extends {id:string}>({items,cols,renderCard,gridRef,gridProps}:AdaptiveCardGridProps<T>){
 const rule=getCardRule(cols);
 const layoutStyle={...(rule.layoutMode==='masonry'?{display:'block',columnCount:cols,columnGap:rule.gapPx+'px'}:
  {display:'grid',gridTemplateColumns:'repeat('+cols+', minmax(0, 1fr))',gap:rule.gapPx+'px'}),
  '--tile-pad':rule.padPx+'px','--tile-radius':rule.radiusPx+'px','--tile-title-size':rule.titleSizePx+'px',
  '--tile-title-lines':rule.titleLines,'--tile-body-lines':rule.bodyLines,'--tile-code-lines':rule.codeLines,
  '--adaptive-grid-gap':rule.gapPx+'px','--adaptive-tile-size':'calc((100cqi - '+(rule.gapPx*(cols-1))+'px) / '+cols+')','--adaptive-image-aspect':rule.imageAspect};
 return <div {...gridProps} ref={gridRef}
  className={'vault-resource-grid vault-resource-grid--'+rule.layoutMode+' '+(gridProps?.className??'')}
  style={{...layoutStyle,...gridProps?.style} as CSSProperties} data-layout-mode={rule.layoutMode} data-grid-preset={rule.preset}>
  {items.map((item)=>renderCard(item,rule))}
  {Array.from({length:Math.max(0,cols*cols-items.length)},(_,offset)=>{
   const index=items.length+offset;
   return <div key={'empty-'+index} className="vault-grid-empty-cell" role="gridcell"
    aria-rowindex={Math.floor(index/cols)+1} aria-colindex={index%cols+1}
    aria-label={'Ô trống, hàng '+(Math.floor(index/cols)+1)+', cột '+(index%cols+1)} data-empty-cell="true"/>;
  })}
 </div>;
}