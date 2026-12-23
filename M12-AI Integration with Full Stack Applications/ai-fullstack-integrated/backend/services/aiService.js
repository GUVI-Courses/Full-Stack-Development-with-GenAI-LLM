import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

if (!process.env.GEMINI_API_KEY) {
    throw new Error(
        "GEMINI_API_KEY is missing. Add your API key to the backend .env file."
    );
}

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
});

const MODEL = "gemini-3.5-flash";

export async function generateContent(prompt) {
    const response = await ai.models.generateContent({
        model: MODEL,
        contents: prompt,
    });

    return response.text;
}

export async function summarizeContent(content) {
    return generateContent(
        `Summarize the following content:\n\n${content}`
    );
}
