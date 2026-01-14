
import { GoogleGenAI, Type } from "@google/genai";
import { AIAnalysisResult } from "../types";

export const analyzeDataWithGemini = async (dataSample: any[]): Promise<AIAnalysisResult> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const prompt = `
    Analyze this sample data and act as a senior data engineer. 
    1. Infer the schema and data types for each field.
    2. Suggest robust validation rules (min, max, required, patterns for emails/dates).
    3. Identify potential quality issues based on the sample.
    4. Suggest data cleaning steps.

    Data Sample (JSON):
    ${JSON.stringify(dataSample, null, 2)}

    Return a JSON response following this structure:
    {
      "suggestedRules": [
        { "field": "string", "type": "string|number|date|boolean|email", "required": boolean, "min": number, "max": number, "pattern": "regex", "description": "why this rule?" }
      ],
      "dataQualityScore": number (0-100),
      "observations": ["string"],
      "cleaningSuggestions": ["string"]
    }
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            suggestedRules: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  field: { type: Type.STRING },
                  type: { type: Type.STRING },
                  required: { type: Type.BOOLEAN },
                  min: { type: Type.NUMBER },
                  max: { type: Type.NUMBER },
                  pattern: { type: Type.STRING },
                  description: { type: Type.STRING }
                },
                required: ["field", "type", "required", "description"]
              }
            },
            dataQualityScore: { type: Type.NUMBER },
            observations: { type: Type.ARRAY, items: { type: Type.STRING } },
            cleaningSuggestions: { type: Type.ARRAY, items: { type: Type.STRING } }
          },
          required: ["suggestedRules", "dataQualityScore", "observations", "cleaningSuggestions"]
        }
      }
    });

    const resultText = response.text || "{}";
    return JSON.parse(resultText) as AIAnalysisResult;
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw new Error("Failed to analyze data with AI.");
  }
};
