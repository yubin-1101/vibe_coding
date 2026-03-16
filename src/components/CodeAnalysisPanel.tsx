import type { CodeAnalysis } from '../types';
import styles from './CodeAnalysisPanel.module.css';

interface Props {
  analysis: CodeAnalysis | null;
  isAnalyzing: boolean;
  onRequest: () => void;
  hasCode: boolean;
}

export default function CodeAnalysisPanel({ analysis, isAnalyzing, onRequest, hasCode }: Props) {
  if (!hasCode) return null;

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.label}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <span>Code Analysis</span>
        </div>
        <button
          className={styles.analyzeBtn}
          onClick={onRequest}
          disabled={isAnalyzing}
        >
          {isAnalyzing ? (
            <>
              <span className={styles.spinner} />
              분석 중...
            </>
          ) : analysis ? (
            <>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="23 4 23 10 17 10" />
                <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
              </svg>
              다시 분석
            </>
          ) : (
            <>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              코드 분석하기
            </>
          )}
        </button>
      </div>

      {isAnalyzing && (
        <div className={styles.loading}>
          <div className={styles.loadingDots}>
            <span /><span /><span />
          </div>
          <p>AI가 코드를 분석하고 있습니다...</p>
        </div>
      )}

      {analysis && !isAnalyzing && (
        <div className={styles.content}>
          {/* 구조 분석 */}
          <div className={styles.section}>
            <div className={styles.sectionTitle}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="7" height="7" />
                <rect x="14" y="3" width="7" height="7" />
                <rect x="3" y="14" width="7" height="7" />
                <rect x="14" y="14" width="7" height="7" />
              </svg>
              구조
            </div>
            <p className={styles.sectionText}>{analysis.structure}</p>
          </div>

          {/* 사용된 함수 */}
          {analysis.functions.length > 0 && (
            <div className={styles.section}>
              <div className={styles.sectionTitle}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="16 18 22 12 16 6" />
                  <polyline points="8 6 2 12 8 18" />
                </svg>
                함수 / 메서드
              </div>
              <ul className={styles.tagList}>
                {analysis.functions.map((fn, i) => (
                  <li key={i} className={styles.tag}>
                    <span className={styles.tagDot}>f</span>
                    {fn}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* 사용된 기술 */}
          {analysis.techniques.length > 0 && (
            <div className={styles.section}>
              <div className={styles.sectionTitle}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
                사용된 기술
              </div>
              <ul className={styles.tagList}>
                {analysis.techniques.map((tech, i) => (
                  <li key={i} className={styles.techTag}>
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* 코드 설명 */}
          {analysis.explanation && (
            <div className={styles.section}>
              <div className={styles.sectionTitle}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                  <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                </svg>
                코드 학습
              </div>
              <p className={styles.explanation}>{analysis.explanation}</p>
            </div>
          )}
        </div>
      )}

      {!analysis && !isAnalyzing && (
        <div className={styles.empty}>
          <p>"코드 분석하기" 버튼을 눌러 생성된 코드의 구조, 함수, 기술을 확인해보세요.</p>
        </div>
      )}
    </div>
  );
}
