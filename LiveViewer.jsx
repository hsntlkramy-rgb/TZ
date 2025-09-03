import React, { useState, useEffect } from 'react';
import styles from './LiveViewer.module.css';
import { FaHome, FaBroadcastTower, FaPlusCircle, FaCompass, FaInbox, FaUser } from 'react-icons/fa';

const LiveViewer = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className={styles.liveContainer}>
      {/* Top Bar */}
      <div className={styles.topBar}>
        <span className={styles.time}>{time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
        <div className={styles.viewerInfo}>
          <span className={styles.eyeIcon}>👀</span>
          <span className={styles.viewerCount}>1</span>
          <span className={styles.viewerText}>1 user is watching</span>
          <span className={styles.avatarCircle}>US</span>
        </div>
        <button className={styles.closeBtn}>✕</button>
      </div>

      {/* Fullscreen Video Area */}
      <div className={styles.videoArea}>
        <img src="https://placehold.co/400x700/000/fff?text=Live+Video" alt="Live Stream" className={styles.video} />
      </div>

      {/* Floating Bottom Navigation Bar */}
      <div className={styles.bottomNavBar}>
        <button className={styles.navBtn}><FaHome /></button>
        <button className={styles.navBtnActive}><FaBroadcastTower /></button>
        <button className={styles.navBtn}><FaPlusCircle /></button>
        <button className={styles.navBtn}><FaCompass /></button>
        <button className={styles.navBtn}><FaInbox /></button>
        <button className={styles.navBtn}><FaUser /></button>
      </div>
    </div>
  );
};

export default LiveViewer; 