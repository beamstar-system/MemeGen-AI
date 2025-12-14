import React from 'react';
import { CaptionPosition } from '../types';

interface MemeCanvasProps {
  imageSrc: string | null;
  caption: string | null;
  position: CaptionPosition;
  isProcessing: boolean;
}

const MemeCanvas: React.FC<MemeCanvasProps> = ({ imageSrc, caption, position, isProcessing }) => {
  if (!imageSrc) {
    return (
      <div className="w-full aspect-square bg-gray-800 rounded-xl flex items-center justify-center border-2 border-dashed border-gray-600">
        <div className="text-center text-gray-500">
          <p className="mb-2 text-4xl">🖼️</p>
          <p>Upload an image or select a template</p>
        </div>
      </div>
    );
  }

  let positionClass = '';
  switch (position) {
    case 'top': positionClass = 'top-4'; break;
    case 'bottom': positionClass = 'bottom-4'; break;
    case 'center': positionClass = 'top-1/2 -translate-y-1/2'; break;
  }

  return (
    <div className="relative w-full rounded-xl overflow-hidden bg-black shadow-2xl ring-1 ring-white/10 group">
      <img
        src={imageSrc}
        alt="Meme Canvas"
        className={`w-full h-auto max-h-[60vh] object-contain mx-auto transition-opacity duration-300 ${isProcessing ? 'opacity-50 blur-sm' : 'opacity-100'}`}
      />
      
      {isProcessing && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-500"></div>
        </div>
      )}

      {caption && !isProcessing && (
        <div className={`absolute left-0 right-0 px-4 text-center pointer-events-none ${positionClass}`}>
          <h2 className="meme-text text-3xl md:text-5xl text-white font-bold leading-tight break-words uppercase">
            {caption}
          </h2>
        </div>
      )}
    </div>
  );
};

export default MemeCanvas;