export interface CardSizingInput {
  type: 'link' | 'image' | 'color' | 'text' | 'code';
  title: string;
  description?: string;
  content?: string;
  code?: string;
  url?: string;
  hex?: string;
}
export interface CardSizing {
  size: 'xs' | 'sm' | 'md' | 'lg';
  asCompactPill: boolean;
  colSpan: 1 | 2;
  totalText: number;
  lineCount: number;
}
export function getCardSizing(resource: CardSizingInput, cols: number): CardSizing {
  const content = resource.type === 'code' ? resource.code ?? ''
    : resource.type === 'link' ? resource.url ?? ''
    : resource.type === 'text' ? resource.content ?? '' : '';
  const description = resource.description ?? '';
  const totalText = resource.title.length + content.length + description.length;
  const lineCount = Math.max(content ? content.split(/\r?\n/).length : 0, description ? description.split(/\r?\n/).length : 0);
  const shortTextPill = (resource.type === 'text' || resource.type === 'link')
    && cols >= 3 && cols <= 7 && totalText <= 34 && lineCount <= 1;
  const shortColorPill = resource.type === 'color' && cols >= 3 && cols <= 5
    && resource.title.length <= 18 && description.length <= 48;
  const asCompactPill = shortTextPill || shortColorPill;
  const wideContent = cols >= 3 && cols <= 5 && (
    (resource.type === 'code' && (lineCount >= 4 || content.length >= 160))
    || (resource.type === 'text' && totalText >= 220)
  );
  return {
    size: asCompactPill ? 'xs' : wideContent ? 'lg' : totalText <= 90 ? 'sm' : 'md',
    asCompactPill, colSpan: wideContent ? 2 : 1, totalText, lineCount
  };
}
