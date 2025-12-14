export enum AppMode {
  CAPTION = 'CAPTION',
  EDIT = 'EDIT',
  ANALYZE = 'ANALYZE'
}

export interface MemeTemplate {
  id: string;
  url: string;
  name: string;
}

export interface GenerationResult {
  text?: string;
  images?: string[]; // base64 strings
}

export type CaptionPosition = 'top' | 'bottom' | 'center';

export interface MemeState {
  originalImage: string | null;
  displayImage: string | null; // Can be original or edited
  captions: string[];
  selectedCaption: string | null;
  captionPosition: CaptionPosition;
  analysis: string | null;
  isLoading: boolean;
  error: string | null;
}