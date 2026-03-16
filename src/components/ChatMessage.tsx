import type { Message } from '../types';
import styles from './ChatMessage.module.css';

interface Props {
  message: Message;
}

export default function ChatMessage({ message }: Props) {
  const isUser = message.role === 'user';

  return (
    <div className={`${styles.wrapper} ${isUser ? styles.user : styles.assistant}`}>
      <div className={styles.bubble}>
        <p className={styles.content}>{message.content}</p>
        {message.code && (
          <span className={styles.badge}>code generated</span>
        )}
      </div>
    </div>
  );
}
