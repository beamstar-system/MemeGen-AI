import { MemeTemplate } from './types';

export const TEMPLATES: MemeTemplate[] = [
  {
    id: '1',
    name: 'Distracted Boyfriend',
    url: 'https://picsum.photos/id/1012/800/600', // Using picsum as placeholder logic, in real app use real memes
  },
  {
    id: '2',
    name: 'Two Buttons',
    url: 'https://picsum.photos/id/1025/800/600',
  },
  {
    id: '3',
    name: 'Change My Mind',
    url: 'https://picsum.photos/id/100/800/600',
  },
  {
    id: '4',
    name: 'Drake',
    url: 'https://picsum.photos/id/1062/800/600',
  },
];

export const MODEL_NAMES = {
  CAPTIONING: 'gemini-2.5-flash',
  EDITING: 'gemini-2.5-flash-image',
  ANALYSIS: 'gemini-3-pro-preview',
};