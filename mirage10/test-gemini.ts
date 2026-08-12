import { GoogleGenAI } from "@google/genai";
async function test() {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  try {
    const response = await ai.models.generateContent({
      model: "gemini-flash-latest",
      contents: "Hello"
    });
    console.log("Success flash:", response.text);
  } catch (e: any) {
    console.error("Error flash:", e.message);
  }
}
test();
