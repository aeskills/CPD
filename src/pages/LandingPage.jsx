import { useState, useEffect } from "react";
import { courseInfo } from "../data/modules";
import teacherStudentImg from "../assets/teacher_student_creativity.png";
import { getSchedulerUrl, getStateConfig } from "../utils/stateConfig";

export default function LandingPage({ onNavigate, currentState, startScheduleTimer = true }) {
  const [showScheduleInstruction, setShowScheduleInstruction] = useState(false);
  const [showQuickCertModal, setShowQuickCertModal] = useState(false);

  useEffect(() => {
    if (!startScheduleTimer) return;
    setShowScheduleInstruction(true);
    const timer = setTimeout(() => {
      setShowScheduleInstruction(false);
    }, 4000); // 4 seconds visibility after portal entry
    return () => clearTimeout(timer);
  }, [startScheduleTimer]);

  useEffect(() => {
    if (!showQuickCertModal) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setShowQuickCertModal(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [showQuickCertModal]);

  const handleCTA = () => {
    onNavigate("modules");
  };

  const schedulerUrl = getSchedulerUrl(currentState);
  const stateConfig = getStateConfig(currentState);

  return (
    <div className="landing-auth-container animate-fade-in">
      {/* Top Navbar — CPD Logo on Left, YouTube Tutorials Pill + Schedule Live Session on Right */}
      <header className="landing-navbar">
        <div className="landing-navbar-inner">
          <div className="landing-navbar-brand">
            <div className="navbar-logo-icon">CPD</div>
            <span className="navbar-brand-text">Continuous Professional Development</span>
          </div>

          <div className="landing-navbar-actions">
            {/* Compact YouTube Tutorials Pill beside Schedule Live Session */}
            <a
              href="https://www.youtube.com/@createjoyhappiness"
              target="_blank"
              rel="noopener noreferrer"
              className="navbar-yt-tutorials-pill"
              title="Watch YouTube Tutorials on Create Joy Happiness"
            >
              <span className="navbar-yt-pill-icon" aria-hidden="true">
                <svg width="20" height="14" viewBox="0 0 24 17" fill="none">
                  <rect width="24" height="17" rx="4.5" fill="#FF0000" />
                  <path d="M10 5.2L15.8 8.5L10 11.8V5.2Z" fill="#FFFFFF" />
                </svg>
              </span>
              <span className="navbar-yt-pill-label">YouTube Tutorials</span>
            </a>

            {/* Schedule Live Session Button & 4-Second Auto-Disappearing Tooltip */}
            <div className="schedule-btn-wrapper" style={{ position: "relative", flexShrink: 0 }}>
              <a
                href={schedulerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="schedule-live-btn"
                title="Schedule Live Session"
              >
                <span className="schedule-btn-icon">📅</span>
                <span className="schedule-btn-text">Schedule Live Session</span>
              </a>

              {showScheduleInstruction && (
                <div className="schedule-instruction-popover theme-red-white">
                  <p className="instruction-text-red">
                    If you want to attend a Live CPD Session , Click on Schedule a live session to select your desired date.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Balanced Two-Column Hero Content */}
      <div className="auth-details-side">
        <div className="landing-main-stack">
          {/* Two-Column Hero Content */}
          <div className="glass-banner">
            {/* Left Column — Quick CPD Capsule + Hero Headline, Description & Important Notice */}
            <div className="glass-banner-left">
              <div className="auth-details-middle">
                {/* AIM-Style Compact Eye-Catching Quick CPD Certificate Capsule */}
                <div className="cpd-cert-capsule animate-fade-in">
                  <div className="cpd-cert-capsule-left">
                    <div className="cpd-cert-icon-star" aria-hidden="true">⭐</div>
                    <div className="cpd-cert-text">
                      <div className="cpd-cert-title-row">
                        <strong>Earn CPD Certificate</strong>
                        <span className="cpd-cert-tag">FOR TEACHERS</span>
                      </div>
                      <p className="cpd-cert-desc">
                        Complete all your CPD&apos;s and Earn Your Certificate
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowQuickCertModal(true)}
                    className="cpd-cert-click-btn"
                  >
                    <span>Click Here</span>
                    <span aria-hidden="true">↗</span>
                  </button>
                </div>

                <h1 className="auth-hero-title">
                  Elevate your <span className="text-highlight-red">{stateConfig.heroTitleHighlight || "teaching practice"}</span> with structured, certified learning
                </h1>
                <p className="auth-hero-desc">{courseInfo.overview}</p>

                {/* Important Notice Banner */}
                <div className="credentials-red-notice-banner animate-fade-in">
                  <p className="credentials-notice-body">
                    <strong>Important:</strong> To complete the CPD session, please log in using your school-issued Adobe Express for Education ID or the ID deployed by the Adobe team. Do not use your personal email address to access or complete the CPD session, as it may affect your participation records and certificate eligibility.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column — Illustration + Asynchronous Disclaimer & Go to Course CTA */}
            <div className="glass-banner-right">
              <div className="illustration-wrapper">
                <div className="illustration-accent-circle" />
                <img
                  src={teacherStudentImg}
                  alt="Teacher guiding student in digital creativity"
                  className="illustration-img"
                />
              </div>

              {/* Bottom CTA Container: Asynchronous Disclaimer + Right CTA Button */}
              <div className="bottom-cta-container">
                <div className="course-btn-disclaimer">
                  If you are unable to attend the live session, you can complete your CPD asynchronously by selecting the &quot;Go to Course&quot; option on the portal. You may complete any available CPD session from the course list. If you missed any previous CPD session, you can also complete it through the same option at your convenience.
                </div>
                <div className="bottom-cta-btn-wrapper">
                  <button
                    onClick={handleCTA}
                    className="btn btn-gold btn-lg"
                    style={{
                      padding: "var(--space-3) var(--space-8)",
                      fontSize: "var(--text-base)",
                      fontWeight: "700",
                      borderRadius: "var(--radius-full)",
                      boxShadow: "0 6px 20px rgba(84, 72, 255, 0.45)",
                      cursor: "pointer",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "var(--space-2)",
                      whiteSpace: "nowrap",
                    }}
                  >
                    Go to Course →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick CPD Certificate Details Modal (AIM-Style Steps Modal) */}
      {showQuickCertModal && (
        <div
          className="modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quick-cpd-cert-modal-title"
          onClick={() => setShowQuickCertModal(false)}
        >
          <div
            className="cpd-cert-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="cpd-cert-modal-close"
              onClick={() => setShowQuickCertModal(false)}
              aria-label="Close Quick CPD Certificate popup"
            >
              ✕
            </button>

            <div className="cpd-cert-modal-header">
              <div className="cpd-cert-modal-star" aria-hidden="true">🌟</div>
              <span className="cpd-cert-tag">CPD CERTIFICATE</span>
              <h2 id="quick-cpd-cert-modal-title" className="cpd-cert-modal-title">
                Earn Your CPD Certificate
              </h2>
              <p className="cpd-cert-modal-subtitle">
                Follow three simple steps to complete your Adobe Express for Education CPD session and earn your accredited educator certificate.
              </p>
            </div>

            <div className="cpd-cert-steps-list">
              <div className="cpd-cert-step-item">
                <span className="cpd-cert-step-num">1</span>
                <div>
                  <strong>Attend Live or Self-Paced Session</strong>
                  <p>Join a scheduled Live CPD Session or explore any session asynchronously from the Course Dashboard.</p>
                </div>
              </div>
              <div className="cpd-cert-step-item">
                <span className="cpd-cert-step-num">2</span>
                <div>
                  <strong>Submit Your Creative Activity Link</strong>
                  <p>Log in with your school-issued Adobe Express for Education ID and submit your project link via the session submission form.</p>
                </div>
              </div>
              <div className="cpd-cert-step-item">
                <span className="cpd-cert-step-num">3</span>
                <div>
                  <strong>Receive Your Official CPD Certificate</strong>
                  <p>Earn your accredited Continuous Professional Development certificate recognizing your digital creativity skills.</p>
                </div>
              </div>
            </div>

            <div className="cpd-cert-modal-actions">
              <button
                type="button"
                className="btn btn-gold"
                style={{ flex: 1, height: "44px" }}
                onClick={() => {
                  setShowQuickCertModal(false);
                  handleCTA();
                }}
              >
                Start CPD Course →
              </button>
              <a
                href={schedulerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost"
                style={{ height: "44px" }}
                onClick={() => setShowQuickCertModal(false)}
              >
                📅 Schedule Live
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
