import { PaperTone } from '../domain/types';

export interface PaperToneOption {
  id: PaperTone;
  label: string;
  color: string;
  ink: string;
  border: string;
}

export const PAPER_TONES: PaperToneOption[] = [
  { id: 'paper', label: 'Giấy kem', color: '#F7F2E8', ink: '#39362F', border: '#E9E0D1' },
  { id: 'butter', label: 'Vàng nhạt', color: '#FFF1C9', ink: '#51432A', border: '#F1DFAE' },
  { id: 'blush', label: 'Hồng phấn', color: '#FBE4E4', ink: '#573B40', border: '#EFCFD1' },
  { id: 'mint', label: 'Xanh mint', color: '#E2F1E7', ink: '#344A3D', border: '#C9E1D1' },
  { id: 'lilac', label: 'Tím lavender', color: '#ECE7F8', ink: '#463E59', border: '#D9D0EC' },
  { id: 'sky', label: 'Xanh trời', color: '#E2EFF8', ink: '#354957', border: '#C9DFEC' }
];

export function getPaperTone(tone?: PaperTone): PaperToneOption {
  return PAPER_TONES.find((option) => option.id === tone) ?? PAPER_TONES[0];
}
