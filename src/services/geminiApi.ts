import type { ConversationEntry } from '../types';

const API_BASE = 'https://generativelanguage.googleapis.com/v1beta/models';
const GENERATE_MODEL = 'gemini-2.5-flash';
const ANALYSIS_MODEL = 'gemini-2.0-flash-lite';

const SYSTEM_INSTRUCTION = `You are a frontend code generator. When the user describes a UI component or webpage, generate a single, self-contained HTML file with all CSS in a <style> tag and all JavaScript in a <script> tag. Do NOT use external CDN links unless the user explicitly requests a library. Always use modern CSS (flexbox, grid, custom properties) and vanilla JavaScript. Make the design clean, modern, and visually appealing with good spacing, typography, and color choices. Wrap your code output in a \`\`\`html code fence. You may include a brief explanation (1-2 sentences) before the code block. Always respond in the same language the user uses.`;

const ANALYSIS_INSTRUCTION = `You are a code analysis assistant. Analyze the given HTML/CSS/JS code and respond ONLY with a valid JSON object (no markdown, no code fences). Use this exact format:
{
  "structure": "Brief description of the overall HTML structure and layout approach in Korean",
  "functions": ["function or method name — what it does (Korean)", ...],
  "techniques": ["CSS/JS technique or API used — brief explanation (Korean)", ...],
  "explanation": "A beginner-friendly explanation of how this code works, step by step, in Korean. Cover the HTML structure, CSS styling approach, and JavaScript logic."
}
Keep each array item concise (under 60 chars). The explanation should be 3-5 sentences.`;

let lastRequestTime = 0;
const MIN_REQUEST_INTERVAL = 6000; // 분당 10회 이하로 유지

function getApiKey(): string {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('API 키가 설정되지 않았습니다. .env 파일에 VITE_GEMINI_API_KEY를 추가하세요.');
  }
  return apiKey;
}

async function throttledFetch(url: string, body: object): Promise<Response> {
  const now = Date.now();
  const elapsed = now - lastRequestTime;
  if (elapsed < MIN_REQUEST_INTERVAL) {
    await new Promise((resolve) => setTimeout(resolve, MIN_REQUEST_INTERVAL - elapsed));
  }
  lastRequestTime = Date.now();

  const fetchOnce = () =>
    fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });

  let response = await fetchOnce();

  // 429 또는 503 발생 시 최대 3회 재시도 (점점 대기 시간 증가)
  for (let attempt = 0; attempt < 3; attempt++) {
    if (response.status === 429 || response.status === 503) {
      const baseWait = response.status === 429 ? 15000 : 5000;
      const waitTime = baseWait * (attempt + 1); // 15s, 30s, 45s 또는 5s, 10s, 15s
      await new Promise((resolve) => setTimeout(resolve, waitTime));
      lastRequestTime = Date.now();
      response = await fetchOnce();
    } else {
      break;
    }
  }

  if (!response.ok) {
    if (response.status === 429) {
      throw new Error('API 요청 한도를 초과했습니다. 약 1분 후 다시 시도해주세요.');
    }
    if (response.status === 503) {
      throw new Error('AI 서버가 일시적으로 불안정합니다. 잠시 후 다시 시도해주세요.');
    }
    if (response.status === 403 || response.status === 400) {
      throw new Error('API 키가 유효하지 않습니다. 키를 확인해주세요.');
    }
    throw new Error(`API 오류가 발생했습니다. (${response.status})`);
  }

  return response;
}

function extractText(data: Record<string, unknown>): string {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const text = (data as any)?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) throw new Error('AI로부터 응답을 받지 못했습니다.');
  return text;
}

export async function generateContent(
  history: ConversationEntry[],
): Promise<string> {
  const apiKey = getApiKey();
  const url = `${API_BASE}/${GENERATE_MODEL}:generateContent?key=${apiKey}`;

  const response = await throttledFetch(url, {
    system_instruction: { parts: [{ text: SYSTEM_INSTRUCTION }] },
    contents: history,
    generationConfig: { temperature: 0.7, maxOutputTokens: 8192 },
  });

  const data = await response.json();
  return extractText(data);
}

export async function analyzeCode(code: string): Promise<string> {
  const apiKey = getApiKey();
  const url = `${API_BASE}/${ANALYSIS_MODEL}:generateContent?key=${apiKey}`;

  const response = await throttledFetch(url, {
    system_instruction: { parts: [{ text: ANALYSIS_INSTRUCTION }] },
    contents: [
      { role: 'user', parts: [{ text: `다음 코드를 분석해줘:\n\n${code}` }] },
    ],
    generationConfig: { temperature: 0.3, maxOutputTokens: 4096 },
  });

  const data = await response.json();
  return extractText(data);
}
