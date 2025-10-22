
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const runChat = async (prompt: string, history: { role: 'user' | 'model', parts: { text: string }[] }[]) => {
  try {
    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      history: history,
      config: {
        systemInstruction: 'You are a friendly and knowledgeable educational assistant named Sparky. You help users understand complex topics, answer their questions, and provide encouragement in their learning journey. Your tone is positive, helpful, and accessible.',
      },
    });

    const response = await chat.sendMessage({ message: prompt });
    return response.text;
  } catch (error) {
    console.error("Gemini API call failed:", error);
    return "I'm sorry, I'm having trouble connecting right now. Please try again later.";
  }
};
