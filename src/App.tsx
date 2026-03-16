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
    isLoading,
    sendPrompt,
    codeAnalysis,
    isAnalyzing,
    requestAnalysis,
  } = useGemini();

  return (
    <>
      <Header />
      <main className={styles.main}>
        <div className={styles.chatPanel}>
          <ChatPanel messages={messages} isLoading={isLoading} onSend={sendPrompt} />
        </div>
        <div className={styles.rightPanel}>
          <CodeEditor code={currentCode} />
          <FeedbackBar onSend={sendPrompt} disabled={isLoading} hasCode={!!currentCode} />
          <LivePreview code={currentCode} />
          <CodeAnalysisPanel
            analysis={codeAnalysis}
            isAnalyzing={isAnalyzing}
            onRequest={requestAnalysis}
            hasCode={!!currentCode}
          />
        </div>
      </main>
    </>
  );
}
