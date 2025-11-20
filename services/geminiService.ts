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
  language: string
): Promise<{ text: string; sources: Source[] }> => {
  try {
    // Construct a chat-like prompt context
    const conversationHistory = history
      .map((msg) => `${msg.role === 'user' ? 'User' : 'MahdiYar'}: ${msg.text}`)
      .join('\n');
    
    const fullPrompt = `${conversationHistory}\nUser: ${prompt}\nMahdiYar:`;

    let modelName = 'gemini-2.5-flash';
    let config: any = {
      systemInstruction: getSystemInstruction(language),
    };

    // Configure based on mode
    switch (mode) {
      case 'fast':
        // Low latency, no tools
        modelName = 'gemini-flash-lite-latest';
        break;
      
      case 'research':
        // Standard flash with Grounding
        modelName = 'gemini-2.5-flash';
        config.tools = [{ googleSearch: {} }];
        break;

      case 'deep':
        // Reasoning model with thinking budget
        modelName = 'gemini-3-pro-preview';
        config.thinkingConfig = { thinkingBudget: 32768 };
        // Note: maxOutputTokens should not be set when using thinkingBudget
        break;
    }

    const response = await ai.models.generateContent({
      model: modelName,
      contents: fullPrompt,
      config: config,
    });

    const text = response.text || "Sorry, I could not generate a response.";
    
    // Extract grounding metadata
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

    return { text, sources: uniqueSources };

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