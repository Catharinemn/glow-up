import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function askBeautyAssistant(prompt: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
        systemInstruction: "Você é um assistente de beleza especializado em skincare e maquiagem. Use informações da internet para dar dicas precisas e seguras. Sempre recomende consultar um dermatologista para problemas sérios de pele. Responda em Português do Brasil.",
      },
    });

    return {
      text: response.text || "Desculpe, não consegui processar sua pergunta.",
      sources: response.candidates?.[0]?.groundingMetadata?.groundingChunks?.map(chunk => ({
        title: chunk.web?.title,
        uri: chunk.web?.uri
      })).filter(s => s.title && s.uri) || []
    };
  } catch (error) {
    console.error("Gemini Error:", error);
    return { text: "Houve um erro ao conectar com a IA. Verifique sua conexão.", sources: [] };
  }
}
