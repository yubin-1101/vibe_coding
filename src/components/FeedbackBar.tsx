import { useState, useRef, useEffect } from 'react';
import styles from './FeedbackBar.module.css';

interface Props {
  onSend: (text: string) => void;
  disabled: boolean;
  hasCode: boolean;
}

const QUICK_FEEDBACKS = [
  { label: 'UI 개선', icon: '✦', prefix: '[UI 개선 요청] ', placeholder: 'UI에서 어떤 부분을 개선하고 싶은지 입력하세요...' },
  { label: '반응형', icon: '⊞', prefix: '[반응형 요청] ', placeholder: '어떤 기기나 화면 크기에 맞추고 싶은지 입력하세요...' },
  { label: '애니메이션', icon: '◎', prefix: '[애니메이션 요청] ', placeholder: '어떤 애니메이션 효과를 원하는지 입력하세요...' },
  { label: '접근성', icon: '⌘', prefix: '[접근성 개선 요청] ', placeholder: '어떤 접근성 기능을 추가하고 싶은지 입력하세요...' },
  { label: '다크모드', icon: '◐', prefix: '[다크모드 요청] ', placeholder: '다크모드에 대해 원하는 사항을 입력하세요...' },
  { label: '코드 정리', icon: '⟐', prefix: '[리팩토링 요청] ', placeholder: '코드에서 어떤 부분을 정리하고 싶은지 입력하세요...' },
];

export default function FeedbackBar({ onSend, disabled, hasCode }: Props) {
  const [feedbackText, setFeedbackText] = useState('');
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [placeholder, setPlaceholder] = useState('코드에 대한 피드백을 입력하세요...');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (activeCategory) {
      inputRef.current?.focus();
    }
  }, [activeCategory]);

  if (!hasCode) return null;

  const handleCategoryClick = (fb: typeof QUICK_FEEDBACKS[0]) => {
    if (activeCategory === fb.label) {
      setActiveCategory(null);
      setFeedbackText('');
      setPlaceholder('코드에 대한 피드백을 입력하세요...');
    } else {
      setActiveCategory(fb.label);
      setFeedbackText(fb.prefix);
      setPlaceholder(fb.placeholder);
    }
  };

  const handleSendFeedback = () => {
    const trimmed = feedbackText.trim();
    if (!trimmed || disabled) return;
    onSend(trimmed);
    setFeedbackText('');
    setActiveCategory(null);
    setPlaceholder('코드에 대한 피드백을 입력하세요...');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendFeedback();
    }
    if (e.key === 'Escape') {
      setActiveCategory(null);
      setFeedbackText('');
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.topRow}>
        <div className={styles.label}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 20h9" />
            <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
          </svg>
          <span>Code Review</span>
        </div>
      </div>

      <div className={styles.quickActions}>
        {QUICK_FEEDBACKS.map((fb) => (
          <button
            key={fb.label}
            className={`${styles.quickBtn} ${activeCategory === fb.label ? styles.quickBtnActive : ''}`}
            onClick={() => handleCategoryClick(fb)}
            disabled={disabled}
          >
            <span className={styles.quickIcon}>{fb.icon}</span>
            {fb.label}
          </button>
        ))}
      </div>

      <div className={styles.inputRow}>
        <input
          ref={inputRef}
          className={styles.input}
          value={feedbackText}
          onChange={(e) => setFeedbackText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          disabled={disabled}
        />
        <button
          className={styles.sendBtn}
          onClick={handleSendFeedback}
          disabled={disabled || !feedbackText.trim()}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="22" y1="2" x2="11" y2="13" />
            <polygon points="22 2 15 22 11 13 2 9 22 2" />
          </svg>
        </button>
      </div>
    </div>
  );
}
