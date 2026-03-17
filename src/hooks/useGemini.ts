import { useState, useCallback, useRef } from 'react';
import type { Message, ConversationEntry, CodeAnalysis } from '../types';
import { generateContent } from '../services/geminiApi';
import { extractCode } from '../utils/codeExtractor';
import { analyzeCodeLocally } from '../utils/codeAnalyzer';

function createId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

export function useGemini() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [currentCode, setCurrentCode] = useState<string | null>(null);
  const [previousCode, setPreviousCode] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [codeAnalysis, setCodeAnalysis] = useState<CodeAnalysis | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const historyRef = useRef<ConversationEntry[]>([]);

  const sendPrompt = useCallback(async (text: string) => {
    const userMessage: Message = {
      id: createId(),
      role: 'user',
      content: text,
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setError(null);
    setIsLoading(true);
    setCodeAnalysis(null);

    historyRef.current = [
      ...historyRef.current,
      { role: 'user', parts: [{ text }] },
    ];

    try {
      const responseText = await generateContent(historyRef.current);
      const { description, code } = extractCode(responseText);

      const assistantMessage: Message = {
        id: createId(),
        role: 'assistant',
        content: description,
        code: code ?? undefined,
        timestamp: Date.now(),
      };

      setMessages((prev) => [...prev, assistantMessage]);

      historyRef.current = [
        ...historyRef.current,
        { role: 'model', parts: [{ text: responseText }] },
      ];

      if (code) {
        setPreviousCode(currentCode);
        setCurrentCode(code);
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : '알 수 없는 오류가 발생했습니다.';
      setError(errorMessage);

      historyRef.current = historyRef.current.slice(0, -1);

      const errorAssistant: Message = {
        id: createId(),
        role: 'assistant',
        content: `⚠️ ${errorMessage}`,
        timestamp: Date.now(),
      };
      setMessages((prev) => [...prev, errorAssistant]);
    } finally {
      setIsLoading(false);
    }
  }, [currentCode]);

  const requestAnalysis = useCallback(() => {
    if (!currentCode || isAnalyzing) return;

    setIsAnalyzing(true);
    setCodeAnalysis(null);

    // 로컬 분석 — API 호출 없이 즉시 처리
    // 약간의 딜레이로 로딩 UI 표시
    setTimeout(() => {
      const result = analyzeCodeLocally(currentCode);
      setCodeAnalysis(result);
      setIsAnalyzing(false);
    }, 500);
  }, [currentCode, isAnalyzing]);

  const updateCode = useCallback((code: string) => {
    setCurrentCode(code);
    setCodeAnalysis(null);
  }, []);

  return {
    messages,
    currentCode,
    previousCode,
    isLoading,
    error,
    sendPrompt,
    updateCode,
    codeAnalysis,
    isAnalyzing,
    requestAnalysis,
  };
}
