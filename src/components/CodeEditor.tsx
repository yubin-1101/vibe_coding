import { useState, useCallback } from 'react';
import Editor from '@monaco-editor/react';
import { DiffEditor } from '@monaco-editor/react';
import CopyButton from './CopyButton';
import styles from './CodeEditor.module.css';

interface Props {
  code: string | null;
  previousCode: string | null;
  onCodeChange: (code: string) => void;
}

export default function CodeEditor({ code, previousCode, onCodeChange }: Props) {
  const [editable, setEditable] = useState(false);
  const [showDiff, setShowDiff] = useState(false);

  const handleToggle = useCallback(() => {
    setEditable((prev) => !prev);
    setShowDiff(false);
  }, []);

  const handleDiffToggle = useCallback(() => {
    setShowDiff((prev) => !prev);
    setEditable(false);
  }, []);

  const handleEditorChange = useCallback(
    (value: string | undefined) => {
      if (value !== undefined) {
        onCodeChange(value);
      }
    },
    [onCodeChange]
  );

  const hasDiff = !!previousCode && !!code && previousCode !== code;

  return (
    <div className={styles.container}>
      <div className={styles.toolbar}>
        <div className={styles.label}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="16 18 22 12 16 6" />
            <polyline points="8 6 2 12 8 18" />
          </svg>
          <span>{showDiff ? 'Code Diff' : 'Generated Code'}</span>
        </div>
        <div className={styles.toolbarActions}>
          {hasDiff && (
            <button
              className={`${styles.editToggle} ${showDiff ? styles.diffToggleActive : ''}`}
              onClick={handleDiffToggle}
              title="이전 코드와 비교"
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3v18" />
                <path d="M6 6l-3 3 3 3" />
                <path d="M18 12l3 3-3 3" />
              </svg>
              <span>Diff</span>
            </button>
          )}
          {code && !showDiff && (
            <button
              className={`${styles.editToggle} ${editable ? styles.editToggleActive : ''}`}
              onClick={handleToggle}
              title={editable ? '읽기 전용으로 전환' : '편집 모드로 전환'}
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
              </svg>
              <span>{editable ? 'Editing' : 'Edit'}</span>
            </button>
          )}
          {code && <CopyButton text={code} />}
        </div>
      </div>
      <div className={styles.editorWrapper}>
        {code ? (
          showDiff && previousCode ? (
            <DiffEditor
              height="100%"
              language="html"
              theme="vs-dark"
              original={previousCode}
              modified={code}
              options={{
                readOnly: true,
                minimap: { enabled: false },
                wordWrap: 'on',
                fontSize: 13,
                lineNumbers: 'on',
                scrollBeyondLastLine: false,
                renderSideBySide: true,
                overviewRulerLanes: 0,
                padding: { top: 12 },
              }}
            />
          ) : (
            <Editor
              height="100%"
              language="html"
              theme="vs-dark"
              value={code}
              onChange={handleEditorChange}
              options={{
                readOnly: !editable,
                minimap: { enabled: false },
                wordWrap: 'on',
                fontSize: 13,
                lineNumbers: 'on',
                scrollBeyondLastLine: false,
                renderLineHighlight: editable ? 'line' : 'none',
                overviewRulerLanes: 0,
                hideCursorInOverviewRuler: true,
                overviewRulerBorder: false,
                padding: { top: 12 },
                cursorStyle: editable ? 'line' : 'line-thin',
                cursorBlinking: editable ? 'blink' : 'solid',
              }}
            />
          )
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
