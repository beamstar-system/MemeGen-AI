import { GoogleGenAI, Type, Schema } from "@google/genai";
import { MODEL_NAMES } from "../constants";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Helper to clean base64 string
const cleanBase64 = (dataUrl: string): string => {
  return dataUrl.split(',')[1] || dataUrl;
};

const getMimeType = (dataUrl: string): string => {
  const match = dataUrl.match(/^data:(.+);base64,/);
  return match ? match[1] : 'image/jpeg';
};

export const generateMagicCaptions = async (imageBase64: string): Promise<string[]> => {
  try {
    const mimeType = getMimeType(imageBase64);
    const cleanData = cleanBase64(imageBase64);

    const responseSchema: Schema = {
      type: Type.ARRAY,
      items: {
        type: Type.STRING
      },
      description: "A list of 5 funny, viral-worthy meme captions based on the image.",
    };

    const response = await ai.models.generateContent({
      model: MODEL_NAMES.CAPTIONING,
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: mimeType,
              data: cleanData,
            },
          },
          {
            text: "Generate 5 funny, sarcastic, or witty meme captions for this image. Keep them short and punchy.",
          },
        ],
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 1, // High temperature for creativity
      },
    });

    const text = response.text;
    if (!text) return [];
    return JSON.parse(text);
  } catch (error) {
    console.error("Error generating captions:", error);
    throw new Error("Failed to generate magic captions.");
  }
};

export const editImage = async (imageBase64: string, prompt: string): Promise<string> => {
  try {
    const mimeType = getMimeType(imageBase64);
    const cleanData = cleanBase64(imageBase64);

    const response = await ai.models.generateContent({
      model: MODEL_NAMES.EDITING,
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: mimeType,
              data: cleanData,
            },
          },
          {
            text: prompt,
          },
        ],
      },
      // Nano banana models do not support responseMimeType or Schema
    });

    // Check for image in response parts
    if (response.candidates?.[0]?.content?.parts) {
        for (const part of response.candidates[0].content.parts) {
            if (part.inlineData && part.inlineData.data) {
                 return `data:${part.inlineData.mimeType || 'image/png'};base64,${part.inlineData.data}`;
            }
        }
    }
    
    throw new Error("No image generated.");

  } catch (error) {
    console.error("Error editing image:", error);
    throw new Error("Failed to edit image.");
  }
};

export const analyzeImage = async (imageBase64: string): Promise<string> => {
  try {
    const mimeType = getMimeType(imageBase64);
    const cleanData = cleanBase64(imageBase64);

    const response = await ai.models.generateContent({
      model: MODEL_NAMES.ANALYSIS, // Using 3-pro-preview
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: mimeType,
              data: cleanData,
            },
          },
          {
            text: "Analyze this image in extreme detail. Identify the context, the emotions, the objects, and why it might be meme-worthy.",
          },
        ],
      },
    });

    return response.text || "No analysis available.";
  } catch (error) {
    console.error("Error analyzing image:", error);
    throw new Error("Failed to analyze image.");
  }
};
