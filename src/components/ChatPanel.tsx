import { useEffect, useRef } from 'react';
import type { Message } from '../types';
import ChatMessage from './ChatMessage';
import PromptInput from './PromptInput';
import LoadingIndicator from './LoadingIndicator';
import styles from './ChatPanel.module.css';

interface Props {
  messages: Message[];
  isLoading: boolean;
  onSend: (text: string) => void;
}

export default function ChatPanel({ messages, isLoading, onSend }: Props) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  return (
    <div className={styles.panel}>
      <div className={styles.panelHeader}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
        <span>Chat</span>
      </div>

      <div className={styles.messages}>
        {messages.length === 0 && (
          <div className={styles.empty}>
            <div className={styles.emptyIcon}>
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="16 18 22 12 16 6" />
                <polyline points="8 6 2 12 8 18" />
              </svg>
            </div>
            <p className={styles.emptyTitle}>Vibe Coding</p>
            <p className={styles.emptyDesc}>
              만들고 싶은 웹 컴포넌트나 페이지를 설명해주세요.
              <br />
              AI가 코드를 생성하고 실시간으로 미리보기를 보여드립니다.
            </p>
            <div className={styles.examples}>
              <button className={styles.exampleBtn} onClick={() => onSend('깔끔한 로그인 폼을 만들어줘')}>
                로그인 폼
              </button>
              <button className={styles.exampleBtn} onClick={() => onSend('할 일 목록(Todo) 앱을 만들어줘')}>
                Todo 앱
              </button>
              <button className={styles.exampleBtn} onClick={() => onSend('날씨 대시보드 UI를 만들어줘')}>
                날씨 대시보드
              </button>
            </div>
          </div>
        )}

        {messages.map((msg) => (
          <ChatMessage key={msg.id} message={msg} />
        ))}
        {isLoading && <LoadingIndicator />}
        <div ref={bottomRef} />
      </div>

      <PromptInput onSend={onSend} disabled={isLoading} />
    </div>
  );
}
