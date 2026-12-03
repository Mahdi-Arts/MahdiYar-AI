import type { GoogleGenAI } from "@google/genai";
import { Message, Source, ChatMode, VoiceSettings } from "../types";

/**
 * Client-side provider access is intentionally disabled. A provider must be
 * connected through an authenticated server endpoint before these operations
 * can be enabled; never embed a provider key in a browser bundle.
 */
export const AI_PROVIDER_UNAVAILABLE = "AI_PROVIDER_UNAVAILABLE";
export const AI_PROVIDER_CONFIGURED = false;
export const AI_PROVIDER_UNAVAILABLE_MESSAGE =
  "MahdiYar AI is not configured on a secure server. No content was sent.";

export const ai = {
  live: {
    connect: async () => {
      throw new Error(AI_PROVIDER_UNAVAILABLE_MESSAGE);
    },
  },
} as unknown as GoogleGenAI;

export const getLanguageName = (language: string): string => {
  const langNameMap: Record<string, string> = {
    fa: 'Persian (Farsi)', en: 'English', ar: 'Arabic', tr: 'Turkish',
    de: 'German', fr: 'French', es: 'Spanish', ru: 'Russian', zh: 'Chinese', it: 'Italian'
  };
  return langNameMap[language] || 'Persian';
};

function unavailable(): never {
  const error = new Error(AI_PROVIDER_UNAVAILABLE_MESSAGE);
  error.name = AI_PROVIDER_UNAVAILABLE;
  throw error;
}

export const sendMessageToGemini = async (
  _prompt: string,
  _history: Message[],
  _mode: ChatMode,
  _language: string,
  _image?: string
): Promise<{ text: string; sources: Source[]; generatedImage?: string }> => unavailable();

export const transcribeAudio = async (
  _audioBase64: string,
  _mimeType: string,
  _language: string
): Promise<string> => unavailable();

export const generateSpeech = async (
  _text: string,
  _voiceSettings: VoiceSettings
): Promise<ArrayBuffer> => unavailable();
