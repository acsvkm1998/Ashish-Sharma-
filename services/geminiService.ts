
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY || '';

export const generateProductDescription = async (productName: string, category: string): Promise<string> => {
  if (!API_KEY) return "AI description unavailable (API Key not found).";

  try {
    const ai = new GoogleGenAI({ apiKey: API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Generate a short, professional, and catchy product description for a ${category} item named "${productName}" for a local shop called VKM Associates. Keep it under 100 words.`,
    });
    
    return response.text || "No description generated.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Failed to generate description with AI.";
  }
};

export const getSmartSearchSuggestions = async (query: string): Promise<string[]> => {
    if (!API_KEY || query.length < 3) return [];

    try {
        const ai = new GoogleGenAI({ apiKey: API_KEY });
        const response = await ai.models.generateContent({
            model: 'gemini-3-flash-preview',
            contents: `The user is searching for "${query}" in a shop selling stationery, books, printing services, and office furniture. Suggest 3-5 related specific items or categories that might interest them. Return as a plain list separated by commas.`,
        });
        
        return response.text.split(',').map(s => s.trim());
    } catch (error) {
        return [];
    }
}
