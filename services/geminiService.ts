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

export type TextProviderStatus = { ready: boolean; provider: 'workers_ai' | 'agentrouter' | null };
export type TextQuotaStatus = { remaining: number; resetAt: string; cohort: 'guest' | 'member' };

export async function getTextProviderStatus(): Promise<TextProviderStatus> {
  if (!navigator.onLine) return { ready: false, provider: null };
  try {
    const response = await fetch('/api/mahdiyar/status', { method: 'GET', cache: 'no-store' });
    if (!response.ok) return { ready: false, provider: null };
    const body = await response.json();
    const provider = body?.provider === 'workers_ai' || body?.provider === 'agentrouter' ? body.provider : null;
    return { ready: body?.configured === true && provider !== null, provider };
  } catch { return { ready: false, provider: null }; }
}

export async function getTextQuotaStatus(): Promise<TextQuotaStatus | null> {
  if (!navigator.onLine) return null;
  try {
    const response = await fetch('/api/mahdiyar/quota?service=chat', { method: 'GET', cache: 'no-store' });
    if (!response.ok) return null;
    const body = await response.json();
    if (body?.unit !== 'requests' || body?.service !== 'chat'
      || !['guest', 'member'].includes(body?.cohort)
      || !Number.isSafeInteger(body?.remaining) || body.remaining < 0
      || typeof body?.resetAt !== 'string' || !Number.isFinite(Date.parse(body.resetAt))) return null;
    return { remaining: body.remaining, resetAt: body.resetAt, cohort: body.cohort };
  } catch { return null; }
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
  image?: string,
  signal?: AbortSignal
): Promise<{ text: string; sources: Source[]; generatedImage?: string }> => {
  if (image || !prompt.trim() || prompt.length > 1200) return unavailable();
  const prior = history.slice(0, -1).filter((item) => item.id !== 'welcome' && !item.isError && !item.image)
    .slice(-4).map((item) => ({ role: item.role === 'model' ? 'assistant' : 'user', content: item.text.slice(0, 1200) }));
  let response: Response;
  try {
    response = await fetch('/api/mahdiyar/chat', {
      method: 'POST', cache: 'no-store', signal,
      headers: { 'content-type': 'application/json', 'idempotency-key': crypto.randomUUID() },
      body: JSON.stringify({ message: prompt.trim(), history: prior, locale: language, mode }),
    });
  } catch (error) {
    // لغو آگاهانهٔ کاربر با AbortController باید به‌جای خطای شبکه گزارش شود
    if (signal?.aborted || (error instanceof DOMException && error.name === 'AbortError')) {
      const cancelled = new Error('request_cancelled');
      cancelled.name = 'AI_REQUEST_CANCELLED';
      throw cancelled;
    }
    throw error;
  }
  let body: { answer?: unknown; error?: string; sources?: unknown; diagnosticId?: string };
  try { body = await response.json(); } catch {
    const error = new Error('invalid_provider_response');
    error.name = 'AI_INVALID_PROVIDER_RESPONSE';
    throw error;
  }
  if (!response.ok || typeof body.answer !== 'string' || !body.answer.trim()) {
    const error = new Error(body.error || 'provider_unavailable') as Error & { diagnosticId?: string };
    const diagnosticId = body.diagnosticId || response.headers.get('x-mahdiyar-diagnostic-id') || undefined;
    if (diagnosticId && /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(diagnosticId)) error.diagnosticId = diagnosticId;
    error.name = body.error === 'quota_exhausted' ? 'AI_QUOTA_EXHAUSTED'
      : body.error === 'sources_unavailable' ? 'AI_SOURCES_UNAVAILABLE'
      : body.error === 'provider_rate_limited' ? 'AI_PROVIDER_RATE_LIMITED'
      : body.error === 'provider_timeout' ? 'AI_PROVIDER_TIMEOUT'
      : body.error === 'request_cancelled' ? 'AI_REQUEST_CANCELLED'
      : body.error === 'invalid_provider_response' ? 'AI_INVALID_PROVIDER_RESPONSE'
      : ['provider_unavailable', 'provider_auth_failed', 'provider_rejected_request', 'quota_unavailable'].includes(body.error || '') ? 'AI_SERVICE_ERROR'
      : AI_PROVIDER_UNAVAILABLE;
    throw error;
  }
  const sources = Array.isArray(body.sources) ? body.sources.filter((source): source is Source =>
    Boolean(source && typeof source === 'object' && typeof (source as Source).title === 'string'
      && typeof (source as Source).uri === 'string' && /^\/(?:tools|products)\/(?:[a-z0-9-]+\/)*(?:\?lang=(?:fa|en))?$/.test((source as Source).uri))
  ) : [];
  return { text: body.answer.trim(), sources };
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
