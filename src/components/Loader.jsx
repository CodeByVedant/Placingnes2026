import React, { useState, useEffect, useRef } from 'react';
import BrandLogo from './BrandLogo';

export default function Loader({ onFinish }) {
  const [hidden, setHidden] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    // Attempt auto play fanfare music
    const audio = audioRef.current;
    if (audio) {
      audio.volume = 0.45;
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => setIsPlaying(true))
          .catch(() => {
            // Autoplay policy prevented playback, wait for interaction
            setIsPlaying(false);
          });
      }
    }

    // Auto dismiss after Marvel sequence completes (around 5.8s)
    const timer = setTimeout(() => {
      dismiss();
    }, 5800);

    return () => clearTimeout(timer);
  }, []);

  const dismiss = () => {
    if (audioRef.current) {
      audioRef.current.pause();
    }
    setHidden(true);
    document.body.classList.remove('loading-active');
    if (onFinish) onFinish();
  };

  const toggleSound = (e) => {
    e.stopPropagation();
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying && !audio.paused) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  };

  return (
    <div
      id="loader"
      className={`fixed inset-0 z-[200] ${hidden ? 'out' : ''}`}
      style={{ border: '10px solid var(--black)' }}
      onClick={dismiss}
      title="Click anywhere to skip"
    >
      <div className="loader-flash" aria-hidden="true" />
      <div className="loader-page loader-page-1" aria-hidden="true" />
      <div className="loader-page loader-page-2" aria-hidden="true" />
      <div className="loader-page loader-page-3" aria-hidden="true" />

      <div className="loader-comic-wrap" aria-hidden="true">
        <div className="loader-comic-bg" />
      </div>

      <div className="loader-speedlines" aria-hidden="true" />
      <div className="loader-overlay" aria-hidden="true" />
      <div className="loader-impact" aria-hidden="true" />

      <audio ref={audioRef} loop playsInline preload="auto">
        <source src="https://placingnes.com/Hero%20Reveal%20Fanfare.mp3" type="audio/mpeg" />
      </audio>

      <button
        type="button"
        className={`loader-sound-btn ${isPlaying ? 'is-playing' : ''}`}
        onClick={toggleSound}
        aria-label={isPlaying ? 'Mute splash music' : 'Play splash music'}
        title={isPlaying ? 'Mute music' : 'Play music'}
      >
        <i className={`fa-solid ${isPlaying ? 'fa-volume-high' : 'fa-volume-xmark'}`} />
      </button>

      <div className="loader-content">
        <div className="marvel-logo-reveal">
          <BrandLogo size="loader" />
        </div>
        <span className="tag fc loader-tag-reveal" style={{ fontSize: '1.3rem' }}>
          Loading Greatness…
        </span>
        <div
          className="loader-bar loader-bar-reveal"
          role="progressbar"
          aria-label="Loading"
          aria-valuemin="0"
          aria-valuemax="100"
        >
          <span className="loader-bar-fill" />
        </div>
      </div>
    </div>
  );
}
