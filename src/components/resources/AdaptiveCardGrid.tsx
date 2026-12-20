import type { HTMLAttributes, ReactNode, Ref } from 'react';
import { getCardRule, type CardLayoutRule } from '../../constants/cardLayoutRules';
interface AdaptiveCardGridProps<T extends {id:string}>{
 items:T[]; cols:number; renderCard:(item:T,rule:CardLayoutRule,index:number)=>ReactNode;
 gridRef?:Ref<HTMLDivElement>; gridProps?:HTMLAttributes<HTMLDivElement>;
}
export function AdaptiveCardGrid<T extends {id:string}>({items,cols,renderCard,gridRef,gridProps}:AdaptiveCardGridProps<T>){
 const rule=getCardRule(cols);
 const layoutStyle=rule.layoutMode==='masonry'?{columnCount:cols,columnGap:rule.gapPx+'px'}:
  {display:'grid',gridTemplateColumns:'repeat('+cols+', minmax(0, 1fr))',gap:rule.gapPx+'px'};
 return <div {...gridProps} ref={gridRef}
  className={'vault-resource-grid vault-resource-grid--'+rule.layoutMode+' '+(gridProps?.className??'')}
  style={{...layoutStyle,...gridProps?.style}} data-layout-mode={rule.layoutMode} data-grid-preset={rule.preset}>
  {items.map((item,index)=>renderCard(item,rule,index))}
  {Array.from({length:Math.max(0,cols*cols-items.length)},(_,offset)=>{
   const index=items.length+offset;
   return <div key={'empty-'+index} className="vault-grid-empty-cell" role="gridcell"
    aria-rowindex={Math.floor(index/cols)+1} aria-colindex={index%cols+1}
    aria-label={'Ô trống, hàng '+(Math.floor(index/cols)+1)+', cột '+(index%cols+1)} data-empty-cell="true"/>;
  })}
 </div>;
}