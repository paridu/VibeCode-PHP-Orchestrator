
import { GoogleGenAI, Type, Modality } from "@google/genai";
import { SYSTEM_PROMPT } from "../constants";
import { ProjectResponse } from "../types";

// Base64 helper
const blobToBase64 = (blob: Blob): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64 = (reader.result as string).split(',')[1];
      resolve(base64);
    };
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
};

export const researchWithSearch = async (prompt: string): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Research the best architectural approach for this project vibe in 2025: ${prompt}. Focus on security and XAMPP compatibility.`,
    config: {
      tools: [{ googleSearch: {} }]
    }
  });
  return response.text || "No research data found.";
};

export const generateProject = async (vibePrompt: string, researchData: string): Promise<ProjectResponse> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: `Research Context: ${researchData}\n\nUser Vibe: ${vibePrompt}`,
      config: {
        systemInstruction: SYSTEM_PROMPT,
        thinkingConfig: { thinkingBudget: 32768 },
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            projectName: { type: Type.STRING },
            description: { type: Type.STRING },
            databaseSchema: { type: Type.STRING },
            mermaidSchema: { type: Type.STRING },
            usageInstructions: { type: Type.STRING },
            evaluation: {
              type: Type.OBJECT,
              properties: {
                score: { type: Type.NUMBER },
                securityRating: { type: Type.NUMBER },
                performanceRating: { type: Type.NUMBER },
                feedback: { type: Type.STRING },
                strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
                improvements: { type: Type.ARRAY, items: { type: Type.STRING } }
              },
              required: ["score", "feedback", "strengths"]
            },
            files: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  path: { type: Type.STRING },
                  content: { type: Type.STRING },
                  language: { type: Type.STRING },
                  agent: { type: Type.STRING }
                },
                required: ["path", "content", "language", "agent"]
              }
            }
          },
          required: ["projectName", "description", "files", "databaseSchema", "mermaidSchema", "evaluation", "usageInstructions"]
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("AI failed to generate project structure.");
    return JSON.parse(text) as ProjectResponse;
  } catch (error) {
    console.error("Project Generation Error:", error);
    throw error;
  }
};

export const getQuickChatResponse = async (message: string): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-lite-latest',
    contents: message,
    config: {
      systemInstruction: "You are a helpful assistant for VibeCode. Keep responses concise and fast."
    }
  });
  return response.text || "";
};

export const speakText = async (text: string): Promise<Uint8Array | null> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-preview-tts",
      contents: [{ parts: [{ text: `Say clearly: ${text}` }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: 'Kore' },
          },
        },
      },
    });
    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (!base64Audio) return null;
    
    // Decode base64 to bytes
    const binaryString = atob(base64Audio);
    const bytes = new Uint8Array(binaryString.length);
    for (let i = 0; i < binaryString.length; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }
    return bytes;
  } catch (err) {
    console.error("TTS Error:", err);
    return null;
  }
};

export const editPreviewImage = async (imageData: string, editPrompt: string): Promise<string | null> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          { inlineData: { data: imageData, mimeType: 'image/png' } },
          { text: `Edit this UI screenshot: ${editPrompt}` }
        ]
      }
    });
    
    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) return part.inlineData.data;
    }
    return null;
  } catch (err) {
    console.error("Image Edit Error:", err);
    return null;
  }
};
