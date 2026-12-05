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

export async function getTextProviderStatus(): Promise<boolean> {
  if (!navigator.onLine) return false;
  try {
    const response = await fetch('/api/mahdiyar/status', { method: 'GET', cache: 'no-store' });
    if (!response.ok) return false;
    const body = await response.json();
    return body?.configured === true;
  } catch { return false; }
}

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
  prompt: string,
  history: Message[],
  mode: ChatMode,
  language: string,
  image?: string
): Promise<{ text: string; sources: Source[]; generatedImage?: string }> => {
  if (image || mode !== 'fast' || !prompt.trim() || prompt.length > 1200) return unavailable();
  const prior = history.slice(0, -1).filter((item) => item.id !== 'welcome' && !item.isError && !item.image)
    .slice(-4).map((item) => ({ role: item.role === 'model' ? 'assistant' : 'user', content: item.text.slice(0, 1200) }));
  const response = await fetch('/api/mahdiyar/chat', {
    method: 'POST', cache: 'no-store',
    headers: { 'content-type': 'application/json', 'idempotency-key': crypto.randomUUID() },
    body: JSON.stringify({ message: prompt.trim(), history: prior, locale: language, mode }),
  });
  let body: { answer?: unknown; error?: string };
  try { body = await response.json(); } catch { return unavailable(); }
  if (!response.ok || typeof body.answer !== 'string' || !body.answer.trim()) {
    const error = new Error(body.error || 'provider_unavailable');
    error.name = body.error === 'quota_exhausted' ? 'AI_QUOTA_EXHAUSTED' : AI_PROVIDER_UNAVAILABLE;
    throw error;
  }
  return { text: body.answer.trim(), sources: [] };
};

export const transcribeAudio = async (
  _audioBase64: string,
  _mimeType: string,
  _language: string
): Promise<string> => unavailable();

export const generateSpeech = async (
  _text: string,
  _voiceSettings: VoiceSettings
): Promise<ArrayBuffer> => unavailable();
