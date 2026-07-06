import { GoogleGenerativeAI } from "@google/generative-ai";

let genAI = null;

export function initGemini(apiKey) {
  genAI = new GoogleGenerativeAI(apiKey);
}

export async function generateImage(prompt) {
  if (!genAI) throw new Error("Gemini not initialized. Provide an API key first.");

  const model = genAI.getGenerativeModel({
    model: "gemini-2.0-flash-exp-image-generation",
    generationConfig: {
      temperature: 1,
      topP: 1,
      topK: 32,
      maxOutputTokens: 8192,
    },
  });

  const result = await model.generateContent(prompt);
  const response = result.response;

  const candidates = response.candidates;
  if (!candidates || candidates.length === 0) {
    throw new Error("No image generated. Try a different prompt.");
  }

  for (const part of candidates[0].content.parts) {
    if (part.inlineData && part.inlineData.mimeType.startsWith("image/")) {
      return {
        mimeType: part.inlineData.mimeType,
        base64: part.inlineData.data,
        dataUrl: `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`,
      };
    }
  }

  const text = response.text();
  throw new Error(text || "No image in response. Try a different prompt.");
}
