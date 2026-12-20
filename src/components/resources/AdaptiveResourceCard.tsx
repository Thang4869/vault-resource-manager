import type { Collection, VaultResource } from '../../domain/types';
import type { CardLayoutRule } from '../../constants/cardLayoutRules';
import { ResourceCard } from './ResourceCard';
interface AdaptiveResourceCardProps{
 resource:VaultResource; rule:CardLayoutRule; collection?:Collection;
 onToggleFavorite:(id:string)=>void|Promise<unknown>; onTogglePin:(id:string)=>void|Promise<unknown>;
 onEdit:(resource:VaultResource)=>void; onDelete:(id:string)=>void|Promise<void>;
 onTagClick:(tag:string)=>void; onNotify:(message:string,type?:'success'|'error')=>void;
 onDuplicate?:(id:string)=>void; selected?:boolean; onSelectionChange?:(id:string,selected:boolean)=>void;
}
export function AdaptiveResourceCard(props:AdaptiveResourceCardProps){return <ResourceCard {...props}/>;}