import { useState, useCallback } from 'react';
import Header from './components/Header';
import ChatPanel from './components/ChatPanel';
import CodeEditor from './components/CodeEditor';
import FeedbackBar from './components/FeedbackBar';
import LivePreview from './components/LivePreview';
import CodeAnalysisPanel from './components/CodeAnalysisPanel';
import { useGemini } from './hooks/useGemini';
import styles from './App.module.css';

export default function App() {
  const {
    messages,
    currentCode,
    previousCode,
    isLoading,
    sendPrompt,
    updateCode,
    codeAnalysis,
    isAnalyzing,
    requestAnalysis,
  } = useGemini();

  const [previewExpanded, setPreviewExpanded] = useState(false);
  const togglePreviewExpanded = useCallback(() => {
    setPreviewExpanded((prev) => !prev);
  }, []);

  return (
    <>
      <Header />
      <main className={styles.main}>
        <div className={styles.chatPanel}>
          <ChatPanel messages={messages} isLoading={isLoading} onSend={sendPrompt} />
        </div>
        <div className={styles.rightPanel}>
          {!previewExpanded && (
            <>
              <CodeEditor code={currentCode} previousCode={previousCode} onCodeChange={updateCode} />
              <FeedbackBar onSend={sendPrompt} disabled={isLoading} hasCode={!!currentCode} />
            </>
          )}
          <LivePreview code={currentCode} expanded={previewExpanded} onToggleExpand={togglePreviewExpanded} />
          {!previewExpanded && (
            <CodeAnalysisPanel
              analysis={codeAnalysis}
              isAnalyzing={isAnalyzing}
              onRequest={requestAnalysis}
              hasCode={!!currentCode}
            />
          )}
        </div>
      </main>
    </>
  );
}
