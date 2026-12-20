export type GridPreset = '3x3' | '5x5' | '7x7' | '9x9';
export type CardTier = 'spacious' | 'balanced' | 'compact' | 'micro';
export interface CardLayoutRule {
 preset:GridPreset; tier:CardTier; cols:number; layoutMode:'masonry'|'grid'; gapPx:number; padPx:number; radiusPx:number;
 titleSizePx:number; titleLines:number; showDescription:boolean; bodyLines:number; showCollection:boolean; showTags:boolean;
 maxTags:number; showActionButtons:'always'|'hover'|'none'; showInlineMetaIcons:boolean;
 colorMode:'full'|'swatch-hex'|'swatch-title'|'swatch-only'; codeLines:number; imageAspect:string;
}
export const CARD_LAYOUT_RULES:Record<GridPreset,CardLayoutRule>={
 '3x3':{preset:'3x3',tier:'spacious',cols:3,layoutMode:'masonry',gapPx:12,padPx:14,radiusPx:14,titleSizePx:14,titleLines:2,showDescription:true,bodyLines:6,showCollection:true,showTags:true,maxTags:3,showActionButtons:'always',showInlineMetaIcons:true,colorMode:'full',codeLines:8,imageAspect:'16 / 10'},
 '5x5':{preset:'5x5',tier:'balanced',cols:5,layoutMode:'masonry',gapPx:10,padPx:10,radiusPx:12,titleSizePx:12.5,titleLines:2,showDescription:false,bodyLines:3,showCollection:false,showTags:true,maxTags:2,showActionButtons:'hover',showInlineMetaIcons:true,colorMode:'swatch-hex',codeLines:4,imageAspect:'4 / 3'},
 '7x7':{preset:'7x7',tier:'compact',cols:7,layoutMode:'grid',gapPx:8,padPx:7,radiusPx:10,titleSizePx:11,titleLines:2,showDescription:false,bodyLines:1,showCollection:false,showTags:false,maxTags:0,showActionButtons:'hover',showInlineMetaIcons:false,colorMode:'swatch-title',codeLines:2,imageAspect:'1 / 1'},
 '9x9':{preset:'9x9',tier:'micro',cols:9,layoutMode:'grid',gapPx:6,padPx:5,radiusPx:8,titleSizePx:10,titleLines:1,showDescription:false,bodyLines:0,showCollection:false,showTags:false,maxTags:0,showActionButtons:'none',showInlineMetaIcons:false,colorMode:'swatch-only',codeLines:0,imageAspect:'1 / 1'}
};
export function getCardRule(cols:number):CardLayoutRule{
 if(cols<=3)return CARD_LAYOUT_RULES['3x3']; if(cols<=5)return CARD_LAYOUT_RULES['5x5'];
 if(cols<=7)return CARD_LAYOUT_RULES['7x7']; return CARD_LAYOUT_RULES['9x9'];
}