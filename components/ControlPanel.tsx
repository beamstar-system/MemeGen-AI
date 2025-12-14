import React, { useState } from 'react';
import { AppMode, CaptionPosition } from '../types';
import { Wand2, Image as ImageIcon, ScanEye, ArrowRight, RefreshCw, LayoutTemplate } from 'lucide-react';

interface ControlPanelProps {
  mode: AppMode;
  setMode: (mode: AppMode) => void;
  isLoading: boolean;
  captions: string[];
  selectedCaption: string | null;
  onSelectCaption: (caption: string) => void;
  onGenerateCaptions: () => void;
  onEditImage: (prompt: string) => void;
  onAnalyzeImage: () => void;
  analysisResult: string | null;
  captionPosition: CaptionPosition;
  setCaptionPosition: (pos: CaptionPosition) => void;
}

const ControlPanel: React.FC<ControlPanelProps> = ({
  mode,
  setMode,
  isLoading,
  captions,
  selectedCaption,
  onSelectCaption,
  onGenerateCaptions,
  onEditImage,
  onAnalyzeImage,
  analysisResult,
  captionPosition,
  setCaptionPosition
}) => {
  const [editPrompt, setEditPrompt] = useState('');

  const renderTabButton = (tabMode: AppMode, icon: React.ReactNode, label: string) => (
    <button
      onClick={() => setMode(tabMode)}
      className={`flex-1 flex flex-col items-center justify-center py-3 text-sm font-medium transition-colors border-b-2 ${
        mode === tabMode
          ? 'border-purple-500 text-purple-400 bg-white/5'
          : 'border-transparent text-gray-400 hover:text-gray-200 hover:bg-white/5'
      }`}
    >
      <span className="mb-1">{icon}</span>
      {label}
    </button>
  );

  return (
    <div className="bg-gray-800/50 backdrop-blur-sm border border-white/10 rounded-xl overflow-hidden flex flex-col h-full max-h-[600px]">
      {/* Tabs */}
      <div className="flex border-b border-white/10">
        {renderTabButton(AppMode.CAPTION, <Wand2 size={18} />, 'Magic Caption')}
        {renderTabButton(AppMode.EDIT, <ImageIcon size={18} />, 'AI Edit')}
        {renderTabButton(AppMode.ANALYZE, <ScanEye size={18} />, 'Analyze')}
      </div>

      {/* Content */}
      <div className="p-6 flex-1 overflow-y-auto">
        
        {/* CAPTION MODE */}
        {mode === AppMode.CAPTION && (
          <div className="space-y-6">
            <button
              onClick={onGenerateCaptions}
              disabled={isLoading}
              className="w-full py-4 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-bold rounded-lg shadow-lg transform transition hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isLoading ? <RefreshCw className="animate-spin" /> : <Wand2 />}
              {isLoading ? 'Dreaming up humor...' : 'Generate Magic Captions'}
            </button>

            {captions.length > 0 && (
              <div className="space-y-3">
                 <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-gray-400 uppercase tracking-widest">Suggestions</span>
                    <div className="flex bg-gray-900 rounded-lg p-1">
                        {(['top', 'center', 'bottom'] as CaptionPosition[]).map(pos => (
                            <button
                                key={pos}
                                onClick={() => setCaptionPosition(pos)}
                                className={`p-1 rounded ${captionPosition === pos ? 'bg-gray-700 text-white' : 'text-gray-500 hover:text-gray-300'}`}
                                title={`Align ${pos}`}
                            >
                                <LayoutTemplate size={14} className={pos === 'top' ? 'rotate-180' : pos === 'bottom' ? '' : 'rotate-90'} />
                            </button>
                        ))}
                    </div>
                 </div>
                {captions.map((caption, idx) => (
                  <button
                    key={idx}
                    onClick={() => onSelectCaption(caption)}
                    className={`w-full text-left p-3 rounded-lg border transition-all ${
                      selectedCaption === caption
                        ? 'bg-purple-500/20 border-purple-500 text-white'
                        : 'bg-gray-900/50 border-gray-700 text-gray-300 hover:bg-gray-800'
                    }`}
                  >
                    "{caption}"
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* EDIT MODE */}
        {mode === AppMode.EDIT && (
          <div className="space-y-6">
            <div className="bg-yellow-500/10 border border-yellow-500/20 p-4 rounded-lg">
              <p className="text-yellow-200 text-sm flex items-start gap-2">
                <ImageIcon size={16} className="mt-1 flex-shrink-0" />
                Powered by Gemini 2.5 Flash Image. Describe how you want to change the image.
              </p>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm text-gray-400">Instruction</label>
              <textarea
                value={editPrompt}
                onChange={(e) => setEditPrompt(e.target.value)}
                placeholder="E.g., Make it look like a pencil sketch, add a sombrero, remove the background..."
                className="w-full bg-gray-900 border border-gray-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none resize-none h-32"
              />
            </div>

            <button
              onClick={() => onEditImage(editPrompt)}
              disabled={isLoading || !editPrompt.trim()}
              className="w-full py-3 bg-white text-gray-900 font-bold rounded-lg hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isLoading ? <RefreshCw className="animate-spin" /> : <ArrowRight />}
              Apply Edits
            </button>
          </div>
        )}

        {/* ANALYZE MODE */}
        {mode === AppMode.ANALYZE && (
          <div className="space-y-6 h-full flex flex-col">
            <div className="bg-blue-500/10 border border-blue-500/20 p-4 rounded-lg">
              <p className="text-blue-200 text-sm flex items-start gap-2">
                <ScanEye size={16} className="mt-1 flex-shrink-0" />
                Powered by Gemini 3 Pro. Get a deep understanding of the meme context.
              </p>
            </div>

            {!analysisResult && (
              <button
                onClick={onAnalyzeImage}
                disabled={isLoading}
                className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-lg disabled:opacity-50 flex items-center justify-center gap-2"
              >
                 {isLoading ? <RefreshCw className="animate-spin" /> : <ScanEye />}
                Analyze Image
              </button>
            )}

            {analysisResult && (
              <div className="flex-1 overflow-y-auto bg-gray-900 rounded-lg p-4 border border-gray-700">
                <h4 className="text-gray-400 text-xs uppercase tracking-widest mb-2">Analysis Result</h4>
                <p className="text-gray-200 text-sm leading-relaxed whitespace-pre-wrap">
                  {analysisResult}
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ControlPanel;