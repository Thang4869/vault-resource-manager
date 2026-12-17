import { PaperTone } from '../domain/types';

export interface PaperToneOption {
  id: PaperTone;
  label: string;
  color: string;
  ink: string;
  border: string;
}

export const PAPER_TONES: PaperToneOption[] = [
  { id: 'paper', label: 'Giấy kem', color: '#EAE0CC', ink: '#3A3025', border: '#D7C8AF' },
  { id: 'butter', label: 'Giấy cát', color: '#DFD1B7', ink: '#3A3025', border: '#CCB99A' },
  { id: 'blush', label: 'Giấy ấm', color: '#E7DAC2', ink: '#3A3025', border: '#D1C0A2' },
  { id: 'mint', label: 'Rêu trầm', color: '#8C775D', ink: '#FBF6EB', border: '#79664F' },
  { id: 'lilac', label: 'Đá xám', color: '#9C8B74', ink: '#FBF6EB', border: '#88775F' },
  { id: 'sky', label: 'Ô-liu xám', color: '#7F8472', ink: '#FBF6EB', border: '#6E7362' }
];

export function getPaperTone(tone?: PaperTone): PaperToneOption {
  return PAPER_TONES.find((option) => option.id === tone) ?? PAPER_TONES[0];
}
