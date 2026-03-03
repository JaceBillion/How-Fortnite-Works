import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getGeminiResponse = async (userPrompt: string, context?: string): Promise<string> => {
  try {
    const model = "gemini-3-flash-preview";
    
    let systemInstruction = "You are an enthusiastic, expert Fortnite coach. Explain concepts simply, using gaming terminology where appropriate (cranking 90s, box fighting, rotating). Keep answers concise and helpful for a visual explainer app.";
    
    if (context) {
      systemInstruction += ` The user is currently looking at the "${context}" section of the app.`;
    }

    const response = await ai.models.generateContent({
      model: model,
      contents: userPrompt,
      config: {
        systemInstruction: systemInstruction,
      }
    });

    return response.text || "Sorry, I couldn't generate a tip right now.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Network error or API limit reached. Try again later.";
  }
};
