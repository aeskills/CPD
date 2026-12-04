import { useEffect } from "react";

const YOUTUBE_SUBSCRIBE_URL =
  "https://www.youtube.com/@createjoyhappiness?sub_confirmation=1";

export default function YouTubePromoModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="yt-promo-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="yt-promo-heading"
      onClick={onClose}
    >
      <div
        className="yt-promo-modal"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Gradient Header */}
        <div className="yt-promo-header">
          <button
            type="button"
            className="yt-promo-close"
            onClick={onClose}
            aria-label="Close YouTube channel popup"
          >
            ✕
          </button>

          <div className="yt-promo-badge">
            <span className="yt-promo-live-dot" aria-hidden="true" />
            <span>YOUTUBE CHANNEL</span>
          </div>

          <div className="yt-promo-channel-row">
            <div className="yt-promo-logo-box" aria-hidden="true">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="#FFFFFF">
                <path d="M9.5 7.5v9l7.5-4.5-7.5-4.5z" />
              </svg>
            </div>
            <div className="yt-promo-channel-meta">
              <h3 className="yt-promo-channel-name">Create Joy Happiness</h3>
              <span className="yt-promo-channel-handle">@createjoyhappiness</span>
            </div>
          </div>
        </div>

        {/* White Content Body */}
        <div className="yt-promo-body">
          <h2 id="yt-promo-heading" className="yt-promo-title">
            Explore Adobe Express Independently!
          </h2>
          <p className="yt-promo-desc">
            Subscribe to our YouTube channel for Adobe Express tutorials, AI
            design tips, and live learning sessions for students &amp; teachers.
          </p>

          <div className="yt-promo-chips">
            <span className="yt-promo-chip">🎬 Quick Tutorials</span>
            <span className="yt-promo-chip">✨ AI Creativity Tips</span>
            <span className="yt-promo-chip">🎙️ Live Sessions</span>
          </div>

          <a
            href={YOUTUBE_SUBSCRIBE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="yt-promo-cta-btn"
            onClick={onClose}
          >
            <span className="yt-promo-cta-play" aria-hidden="true">
              <svg width="11" height="11" viewBox="0 0 24 24" fill="#FFFFFF">
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
            <span>Subscribe on YouTube</span>
            <span className="yt-promo-cta-arrow" aria-hidden="true">↗</span>
          </a>

          <button
            type="button"
            className="yt-promo-continue-btn"
            onClick={onClose}
          >
            Continue to Portal →
          </button>
        </div>
      </div>
    </div>
  );
}
