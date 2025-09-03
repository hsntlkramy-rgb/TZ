import React, { useState } from 'react';
import styles from './module.css';

const Support = () => {
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSend = () => {
    if (message.trim()) {
      setSent(true);
      setMessage('');
    }
  };

  return (
    <div className={styles.supportContainer}>
      <div className={styles.supportCard}>
        <h2 className={styles.greeting}>Hi, how can we help you?</h2>
        {!sent ? (
          <div className={styles.inputRow}>
            <input
              className={styles.input}
              type="text"
              placeholder="Type your question..."
              value={message}
              onChange={e => setMessage(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSend()}
            />
            <button className={styles.sendBtn} onClick={handleSend}>Send</button>
          </div>
        ) : (
          <div className={styles.thankYou}>Thank you! Our support team will get back to you soon.</div>
        )}
        {/* Space for future support features (FAQ, contact, etc.) */}
      </div>
    </div>
  );
};

export default Support; 