import React, { useEffect, useState } from 'react';

export default function SplashScreen({ onFinish }) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Show splash for 2.5s, then start fade out transition
    const fadeTimer = setTimeout(() => {
      setIsVisible(false);
    }, 2500);

    // Call onFinish when animation fully ends (3s total)
    const finishTimer = setTimeout(() => {
      if (onFinish) onFinish();
    }, 3000);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(finishTimer);
    };
  }, [onFinish]);

  if (!isVisible) {
    return (
      <div className="splash-container fade-out">
        <div className="splash-content">
          <div className="splash-logo">🤝</div>
          <h1 className="splash-title">SAATHI</h1>
          <p className="splash-tagline">Your Senior-Citizen Companion</p>
        </div>
        {/* Style block embedded for simplicity */}
        {styles}
      </div>
    );
  }

  return (
    <div className="splash-container">
      <div className="splash-content">
        <div className="splash-logo pulse-logo">🤝</div>
        <h1 className="splash-title animate-title">SAATHI</h1>
        <p className="splash-tagline animate-tagline">Your Senior-Citizen Companion</p>
      </div>
      {styles}
    </div>
  );
}

const styles = (
  <style>{`
    .splash-container {
      position: absolute;
      inset: 0;
      background: linear-gradient(135deg, #0B1120 0%, #172554 100%);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      z-index: 9999;
      transition: opacity 0.5s ease;
    }

    .splash-container.fade-out {
      opacity: 0;
      pointer-events: none;
    }

    .splash-content {
      text-align: center;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 16px;
    }

    .splash-logo {
      font-size: 80px;
      line-height: 1;
    }

    .pulse-logo {
      animation: pulse-logo-keyframes 2s infinite ease-in-out;
    }

    .splash-title {
      font-size: var(--fs-3xl, 42px);
      font-weight: 900;
      color: #fff;
      letter-spacing: 2px;
    }

    .animate-title {
      animation: slideUp 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    }

    .splash-tagline {
      font-size: var(--fs-base, 18px);
      color: var(--text-secondary, #A8B8D0);
      font-weight: 600;
      letter-spacing: 0.5px;
    }

    .animate-tagline {
      animation: slideUp 1.1s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    }

    @keyframes pulse-logo-keyframes {
      0%, 100% {
        transform: scale(1);
        filter: drop-shadow(0 0 10px rgba(245, 166, 35, 0));
      }
      50% {
        transform: scale(1.12);
        filter: drop-shadow(0 0 30px rgba(245, 166, 35, 0.45));
      }
    }
  `}</style>
);
