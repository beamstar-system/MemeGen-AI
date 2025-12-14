import React, { useEffect, useState } from 'react';
import { TEMPLATES } from '../constants';
import { MemeTemplate } from '../types';

interface TemplateSelectorProps {
  onSelect: (dataUrl: string) => void;
}

const TemplateSelector: React.FC<TemplateSelectorProps> = ({ onSelect }) => {
  // Convert URL to Base64 to standardize app logic
  const handleSelect = async (url: string) => {
    try {
      const response = await fetch(url);
      const blob = await response.blob();
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          onSelect(reader.result);
        }
      };
      reader.readAsDataURL(blob);
    } catch (e) {
      console.error("Failed to load template", e);
    }
  };

  return (
    <div className="w-full overflow-x-auto pb-4">
      <h3 className="text-sm font-semibold text-gray-400 mb-2 uppercase tracking-wider">Trending Templates</h3>
      <div className="flex space-x-4">
        {TEMPLATES.map((template) => (
          <button
            key={template.id}
            onClick={() => handleSelect(template.url)}
            className="flex-shrink-0 relative group rounded-lg overflow-hidden border-2 border-transparent hover:border-purple-500 transition-all"
          >
            <img
              src={template.url}
              alt={template.name}
              className="w-32 h-32 object-cover transition-transform group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
              <span className="text-white text-xs font-bold px-2 text-center">{template.name}</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default TemplateSelector;