export type Message = {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  code?: string;
  timestamp: number;
};

export type ConversationEntry = {
  role: 'user' | 'model';
  parts: Array<{ text: string }>;
};

export type CodeAnalysis = {
  structure: string;
  functions: string[];
  techniques: string[];
  explanation: string;
};
