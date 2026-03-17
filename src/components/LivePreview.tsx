import styles from './LivePreview.module.css';

interface Props {
  code: string | null;
  expanded: boolean;
  onToggleExpand: () => void;
}

export default function LivePreview({ code, expanded, onToggleExpand }: Props) {
  return (
    <div className={styles.container}>
      <div className={styles.toolbar}>
        <div className={styles.label}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <polygon points="10 8 16 12 10 16 10 8" />
          </svg>
          <span>Live Preview</span>
        </div>
        <div className={styles.actions}>
          <button
            className={`${styles.expandBtn} ${expanded ? styles.expandBtnActive : ''}`}
            onClick={onToggleExpand}
            title={expanded ? '축소' : '확대'}
          >
            {expanded ? (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="4 14 10 14 10 20" />
                <polyline points="20 10 14 10 14 4" />
                <line x1="14" y1="10" x2="21" y2="3" />
                <line x1="3" y1="21" x2="10" y2="14" />
              </svg>
            ) : (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="15 3 21 3 21 9" />
                <polyline points="9 21 3 21 3 15" />
                <line x1="21" y1="3" x2="14" y2="10" />
                <line x1="3" y1="21" x2="10" y2="14" />
              </svg>
            )}
          </button>
          <div className={styles.dots}>
            <span className={styles.dot} style={{ background: '#f87171' }} />
            <span className={styles.dot} style={{ background: '#fbbf24' }} />
            <span className={styles.dot} style={{ background: '#34d399' }} />
          </div>
        </div>
      </div>
      <div className={styles.previewWrapper}>
        {code ? (
          <iframe
            className={styles.iframe}
            srcDoc={code}
            sandbox="allow-scripts"
            title="Live Preview"
          />
        ) : (
          <div className={styles.placeholder}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
              <line x1="8" y1="21" x2="16" y2="21" />
              <line x1="12" y1="17" x2="12" y2="21" />
            </svg>
            <p>미리보기가 여기에 표시됩니다</p>
          </div>
        )}
      </div>
    </div>
  );
}
