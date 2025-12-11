import { GoogleGenAI } from "@google/genai";
import { ConversionResult, GroundingSource } from "../types";

const apiKey = process.env.API_KEY;

if (!apiKey) {
  console.error("API_KEY is not defined in the environment variables.");
}

const ai = new GoogleGenAI({ apiKey: apiKey || '' });

export const convertCurrencyWithGemini = async (
  amount: number,
  from: string,
  to: string
): Promise<ConversionResult> => {
  if (!apiKey) {
    throw new Error("API Key is missing. Please check your configuration.");
  }

  try {
    const model = 'gemini-2.5-flash';
    const prompt = `
      Convert ${amount} ${from} to ${to}.
      
      Please provide the response in a clear, user-friendly format.
      Start with the direct conversion result in a large, clear format (e.g., "**100 USD = 92.50 EUR**").
      Then, briefly state the current exchange rate used (e.g., "Rate: 1 USD ≈ 0.925 EUR").
      Finally, add a very brief sentence about the market trend if available (e.g., "The Euro is slightly up today.").
      
      Do not use JSON. Use Markdown.
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
      },
    });

    const text = response.text || "No response generated.";
    
    // Extract grounding sources
    const sources: GroundingSource[] = [];
    const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;

    if (chunks) {
      chunks.forEach((chunk: any) => {
        if (chunk.web?.uri && chunk.web?.title) {
          sources.push({
            uri: chunk.web.uri,
            title: chunk.web.title,
          });
        }
      });
    }

    // Remove duplicates based on URI
    const uniqueSources = sources.filter((v, i, a) => a.findIndex(t => (t.uri === v.uri)) === i);

    return {
      text,
      sources: uniqueSources,
    };

  } catch (error: any) {
    console.error("Gemini API Error:", error);
    throw new Error(error.message || "Failed to convert currency using Gemini.");
  }
};
