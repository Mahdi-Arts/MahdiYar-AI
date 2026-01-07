
import { GoogleGenAI, Modality } from "@google/genai";
import { Message, Source, ChatMode, VoiceSettings } from "../types";

// Initialize the client
export const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getLanguageName = (language: string): string => {
  const langNameMap: Record<string, string> = {
    fa: 'Persian (Farsi)',
    en: 'English',
    ar: 'Arabic',
    tr: 'Turkish',
    de: 'German',
    fr: 'French',
    es: 'Spanish',
    ru: 'Russian',
    zh: 'Chinese',
    it: 'Italian'
  };
  return langNameMap[language] || 'Persian';
};

const getSystemInstruction = (language: string) => {
  const langName = getLanguageName(language);

  return `You are "MahdiYar", an Islamic AI Assistant.
Your goal is to answer religious questions based on authentic Islamic sources.

Rules:
1. Always respond in ${langName} language.
2. Be polite, respectful, and use authentic sources (Quran, Hadith, Fatwas).
3. For rulings, mention famous opinions and advise the user to consult their Marja.
4. Avoid divisive topics.
5. Use Google Search for up-to-date info.
6. If the user greets you, reply with "Salam Alaykum wa Rahmatullah" (translated if needed).`;
};

export const sendMessageToGemini = async (
  prompt: string,
  history: Message[],
  mode: ChatMode,
  language: string,
  image?: string // Base64 string
): Promise<{ text: string; sources: Source[]; generatedImage?: string }> => {
  try {
    let modelName = 'gemini-2.5-flash';
    let config: any = {
      systemInstruction: getSystemInstruction(language),
    };

    let contents: any = '';

    // If image is provided, use the image model and structure the content
    if (image) {
      modelName = 'gemini-2.5-flash-image';
      // For image editing, we don't need system instruction as strictly, or it might conflict slightly
      // But keeping it for tone is fine.
      contents = {
        parts: [
          {
            inlineData: {
              mimeType: 'image/jpeg', // Assuming JPEG for simplicity, can be dynamic
              data: image
            }
          },
          {
            text: prompt || "Edit this image"
          }
        ]
      };
      // Nano Banana series doesn't support systemInstruction in the same way sometimes, 
      // but for consistency with the SDK we try to keep config minimal for images if needed.
    } else {
      // Standard Text Flow
      const conversationHistory = history
        .map((msg) => `${msg.role === 'user' ? 'User' : 'MahdiYar'}: ${msg.text}`)
        .join('\n');
      contents = `${conversationHistory}\nUser: ${prompt}\nMahdiYar:`;

      // Configure based on mode (Only for text models)
      switch (mode) {
        case 'fast':
          modelName = 'gemini-flash-lite-latest';
          break;
        case 'research':
          modelName = 'gemini-2.5-flash';
          config.tools = [{ googleSearch: {} }];
          break;
        case 'deep':
          modelName = 'gemini-3-pro-preview';
          config.thinkingConfig = { thinkingBudget: 32768 };
          break;
      }
    }

    const response = await ai.models.generateContent({
      model: modelName,
      contents: contents,
      config: config,
    });

    let text = "";
    let generatedImage: string | undefined;

    // Parse response for both text and image parts
    if (response.candidates && response.candidates[0].content && response.candidates[0].content.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.text) {
          text += part.text;
        }
        if (part.inlineData) {
          generatedImage = part.inlineData.data;
        }
      }
    }
    
    if (!text && !generatedImage) {
      text = "Sorry, I could not generate a response.";
    }
    
    // Extract grounding metadata (only for text/search models usually)
    const sources: Source[] = [];
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;

    if (groundingChunks) {
      groundingChunks.forEach((chunk: any) => {
        if (chunk.web) {
          sources.push({
            title: chunk.web.title || 'Web Source',
            uri: chunk.web.uri,
          });
        }
      });
    }

    // De-duplicate sources
    const uniqueSources = sources.filter((source, index, self) =>
      index === self.findIndex((t) => (
        t.uri === source.uri
      ))
    );

    return { text, sources: uniqueSources, generatedImage };

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};

export const transcribeAudio = async (audioBase64: string, mimeType: string, language: string): Promise<string> => {
  try {
    const langName = getLanguageName(language);
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: mimeType,
              data: audioBase64
            }
          },
          {
            text: `Please transcribe this audio file accurately. Return ONLY the text. The audio is likely in ${langName}.`
          }
        ]
      }
    });
    return response.text || "";
  } catch (error) {
    console.error("Transcription error:", error);
    throw error;
  }
};

export const generateSpeech = async (text: string, voiceSettings: VoiceSettings): Promise<ArrayBuffer> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-preview-tts",
      contents: [{ parts: [{ text: text }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: voiceSettings.name }, 
          },
        },
      },
    });

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (!base64Audio) throw new Error("No audio data returned");

    // Convert base64 to ArrayBuffer
    const binaryString = atob(base64Audio);
    const len = binaryString.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }
    return bytes.buffer;
  } catch (error) {
    console.error("TTS error:", error);
    throw error;
  }
};
