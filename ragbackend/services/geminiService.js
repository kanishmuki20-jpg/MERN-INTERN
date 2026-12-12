import "dotenv/config";
import { GoogleGenAI } from "@google/genai";

const getAI = () => {
    const apiKey = process.env.GOOGLE_API_KEY;

    if (!apiKey) {
        throw new Error("GOOGLE_API_KEY is missing from .env");
    }

    return new GoogleGenAI({ apiKey });
};

export const createEmbedding = async (text, taskType) => {
    const ai = getAI();

    const response = await ai.models.embedContent({
        model: "gemini-embedding-001",
        contents: text,
        config: {
            taskType: taskType
        }
    });

    return response.embeddings[0].values;
};

export const generateAnswer = async (question, context) => {
    const ai = getAI();

    const response = await ai.models.generateContent({
        model: "gemini-3.5-flash-lite",
        contents: `
            Answer using only the following document information.

            Document:
            ${context}

            Question:
            ${question}

            If the answer is not available,
            say "Answer not found in the uploaded document."
        `
    });

    return response.text;
};