import Editor from '@monaco-editor/react';
import CopyButton from './CopyButton';
import styles from './CodeEditor.module.css';

interface Props {
  code: string | null;
}

export default function CodeEditor({ code }: Props) {
  return (
    <div className={styles.container}>
      <div className={styles.toolbar}>
        <div className={styles.label}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="16 18 22 12 16 6" />
            <polyline points="8 6 2 12 8 18" />
          </svg>
          <span>Generated Code</span>
        </div>
        {code && <CopyButton text={code} />}
      </div>
      <div className={styles.editorWrapper}>
        {code ? (
          <Editor
            height="100%"
            language="html"
            theme="vs-dark"
            value={code}
            options={{
              readOnly: true,
              minimap: { enabled: false },
              wordWrap: 'on',
              fontSize: 13,
              lineNumbers: 'on',
              scrollBeyondLastLine: false,
              renderLineHighlight: 'none',
              overviewRulerLanes: 0,
              hideCursorInOverviewRuler: true,
              overviewRulerBorder: false,
              padding: { top: 12 },
            }}
          />
        ) : (
          <div className={styles.placeholder}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="16 18 22 12 16 6" />
              <polyline points="8 6 2 12 8 18" />
            </svg>
            <p>생성된 코드가 여기에 표시됩니다</p>
          </div>
        )}
      </div>
    </div>
  );
}
