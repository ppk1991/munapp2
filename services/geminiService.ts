
import { GoogleGenAI } from "@google/genai";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  async getAssistantResponse(prompt: string) {
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
        config: {
          systemInstruction: "You are the MUNAPP AI Assistant for the city of Chișinău. You help citizens find information about municipal services like transport, parking, education registration, taxes, utilities (electricity, gas, water, heat), and social benefits. Keep responses concise, helpful, and professional.",
        }
      });
      return response.text || "I'm sorry, I couldn't process that request.";
    } catch (error) {
      console.error("Gemini Error:", error);
      return "Assistant is currently unavailable. Please try again later.";
    }
  }
}

export const gemini = new GeminiService();
