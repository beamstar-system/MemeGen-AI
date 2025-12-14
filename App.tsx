import React, { useState } from 'react';
import { Upload, Download, Sparkles } from 'lucide-react';
import MemeCanvas from './components/MemeCanvas';
import ControlPanel from './components/ControlPanel';
import TemplateSelector from './components/TemplateSelector';
import { generateMagicCaptions, editImage, analyzeImage } from './services/geminiService';
import { AppMode, CaptionPosition } from './types';

const App: React.FC = () => {
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [displayImage, setDisplayImage] = useState<string | null>(null);
  const [captions, setCaptions] = useState<string[]>([]);
  const [selectedCaption, setSelectedCaption] = useState<string | null>(null);
  const [captionPosition, setCaptionPosition] = useState<CaptionPosition>('bottom');
  const [mode, setMode] = useState<AppMode>(AppMode.CAPTION);
  const [isLoading, setIsLoading] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setOriginalImage(result);
        setDisplayImage(result);
        // Reset state
        setCaptions([]);
        setSelectedCaption(null);
        setAnalysisResult(null);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleTemplateSelect = (dataUrl: string) => {
    setOriginalImage(dataUrl);
    setDisplayImage(dataUrl);
    setCaptions([]);
    setSelectedCaption(null);
    setAnalysisResult(null);
    setError(null);
  };

  const handleGenerateCaptions = async () => {
    if (!displayImage) return;
    setIsLoading(true);
    setError(null);
    try {
      const suggestions = await generateMagicCaptions(displayImage);
      setCaptions(suggestions);
    } catch (err) {
      setError("Failed to generate captions. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleEditImage = async (prompt: string) => {
    if (!displayImage) return;
    setIsLoading(true);
    setError(null);
    try {
      const newImage = await editImage(displayImage, prompt);
      setDisplayImage(newImage);
      // We keep the original image in 'originalImage' if we want to add a 'Reset' feature later
    } catch (err) {
      setError("Failed to edit image. Gemini might be busy.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleAnalyzeImage = async () => {
    if (!displayImage) return;
    setIsLoading(true);
    setError(null);
    try {
      const result = await analyzeImage(displayImage);
      setAnalysisResult(result);
    } catch (err) {
      setError("Failed to analyze image.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#121212] text-white flex flex-col">
      {/* Header */}
      <header className="border-b border-white/10 bg-[#1a1a1a]/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
              <Sparkles size={18} className="text-white" />
            </div>
            <h1 className="text-xl font-bold tracking-tight">MemeGen <span className="text-purple-400">AI</span></h1>
          </div>
          
          <div className="flex items-center gap-4">
            <label className="cursor-pointer px-4 py-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors flex items-center gap-2 text-sm font-medium">
              <Upload size={16} />
              <span className="hidden sm:inline">Upload Photo</span>
              <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
            </label>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-6 md:py-8 gap-8 grid grid-cols-1 lg:grid-cols-12">
        
        {/* Left Column: Canvas */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          <MemeCanvas 
            imageSrc={displayImage} 
            caption={selectedCaption} 
            position={captionPosition}
            isProcessing={isLoading && mode === AppMode.EDIT} // Only blur for edit loading
          />
          
          <TemplateSelector onSelect={handleTemplateSelect} />
        </div>

        {/* Right Column: Controls */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          {error && (
            <div className="bg-red-500/10 border border-red-500/20 text-red-200 px-4 py-3 rounded-lg text-sm">
              {error}
            </div>
          )}
          
          {!displayImage ? (
             <div className="bg-gray-800/50 border border-white/10 rounded-xl p-6 text-center text-gray-400">
               <p>Please upload an image or select a template to start using Gemini AI features.</p>
             </div>
          ) : (
            <ControlPanel 
              mode={mode}
              setMode={setMode}
              isLoading={isLoading}
              captions={captions}
              selectedCaption={selectedCaption}
              onSelectCaption={setSelectedCaption}
              onGenerateCaptions={handleGenerateCaptions}
              onEditImage={handleEditImage}
              onAnalyzeImage={handleAnalyzeImage}
              analysisResult={analysisResult}
              captionPosition={captionPosition}
              setCaptionPosition={setCaptionPosition}
            />
          )}

          <div className="mt-auto pt-6 text-center text-xs text-gray-600">
            Powered by Google Gemini 2.5 Flash & 3 Pro
          </div>
        </div>

      </main>
    </div>
  );
};

export default App;