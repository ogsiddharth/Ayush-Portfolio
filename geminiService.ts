import { GoogleGenAI } from "@google/genai";
import { SCOUT_SYSTEM_INSTRUCTION } from '../constants';

const apiKey = process.env.API_KEY || '';

// Initialize the client securely
const ai = new GoogleGenAI({ apiKey });

export const askScoutAgent = async (question: string): Promise<string> => {
  if (!apiKey) {
    return "SCOUT SYSTEM OFFLINE: API Key missing.";
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: question,
      config: {
        systemInstruction: SCOUT_SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });

    return response.text || "No analysis available.";
  } catch (error) {
    console.error("Scout Agent Error:", error);
    return "SCOUT SYSTEM ERROR: Unable to process request.";
  }
};