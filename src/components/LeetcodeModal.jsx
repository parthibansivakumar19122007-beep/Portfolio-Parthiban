import { useState, useEffect, useRef, useCallback } from "react";
import { SiLeetcode } from "react-icons/si";
import { MdVerified } from "react-icons/md";
import {
  FaXmark,
  FaFire,
  FaAward,
  FaTrophy,
  FaCode,
  FaCheck,
  FaRotate,
  FaBolt,
  FaImage,
  FaRocket,
} from "react-icons/fa6";
import leetcodeImg from "../assets/leetcode-progress.png";

const LEETCODE_API_URL =
  "https://alfa-leetcode-api.onrender.com/userProfile/Parthiban__S";
const LEETCODE_PROFILE_URL = "https://leetcode.com/u/Parthiban__S/";

const RING_RADIUS = 70;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

const RANK_BAR_HEIGHTS = [
  24, 38, 28, 50, 42, 65, 52, 74, 48, 86, 62, 70, 92, 58, 78, 66, 95, 72, 84, 60,
];

const FALLBACK_STATS = {
  totalSolved: 141,
  totalQuestions: 4124,
  easySolved: 135,
  totalEasy: 978,
  mediumSolved: 6,
  totalMedium: 2152,
  hardSolved: 0,
  totalHard: 994,
  ranking: 1277562,
  submissions: 342,
  badges: 1,
  recentBadge: "50 Days Badge 2026",
  streak: 27,
  activeDays: 59,
  recentSubmissions: [
    {
      title: "Number of Arithmetic Triplets",
      status: "Accepted",
      lang: "python3",
      time: "Recent",
    },
    {
      title: "Find Most Frequent Vowel and Consonant",
      status: "Accepted",
      lang: "python3",
      time: "Recent",
    },
    {
      title: "Second Largest Digit in a String",
      status: "Accepted",
      lang: "python3",
      time: "Recent",
    },
    {
      title: "Sum of Unique Elements",
      status: "Accepted",
      lang: "python3",
      time: "Recent",
    },
    {
      title: "First Unique Character in a String",
      status: "Accepted",
      lang: "python3",
      time: "Recent",
    },
  ],
};

async function fetchLeetcodeProfile(signal) {
  const res = await fetch(LEETCODE_API_URL, signal ? { signal } : undefined);
  if (!res.ok) return null;
  const data = await res.json();
  if (!data || data.totalSolved === undefined) return null;
  return data;
}

function mergeProfileStats(prev, data) {
  const recents = (data.recentSubmissions || [])
    .filter((sub) => sub.statusDisplay === "Accepted")
    .slice(0, 8)
    .map((sub) => ({
      title: sub.title,
      status: sub.statusDisplay,
      lang: sub.lang,
      time: "Live sync",
    }));

  return {
    ...prev,
    totalSolved: data.totalSolved,
    totalQuestions: data.totalQuestions || prev.totalQuestions,
    easySolved: data.easySolved ?? prev.easySolved,
    totalEasy: data.totalEasy || prev.totalEasy,
    mediumSolved: data.mediumSolved ?? prev.mediumSolved,
    totalMedium: data.totalMedium || prev.totalMedium,
    hardSolved: data.hardSolved ?? prev.hardSolved,
    totalHard: data.totalHard || prev.totalHard,
    ranking: data.ranking || prev.ranking,
    recentBadge: data.recentBadge || prev.recentBadge,
    streak: data.streak ?? prev.streak,
    activeDays: data.activeDays ?? prev.activeDays,
    recentSubmissions: recents.length ? recents : prev.recentSubmissions,
  };
}

function formatSyncTime() {
  return new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function ModalCyberCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let frameId = null;
    let width = 0;
    let height = 0;
    let nodes = [];

    const createNodes = () => {
      const count = width < 640 ? 14 : 24;
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.4 + 0.8,
        hue: Math.random() > 0.45 ? "56, 189, 248" : "168, 85, 247",
        alpha: Math.random() * 0.45 + 0.25,
      }));
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createNodes();
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        if (!prefersReducedMotion) {
          a.x += a.vx;
          a.y += a.vy;
          if (a.x < 0 || a.x > width) a.vx *= -1;
          if (a.y < 0 || a.y > height) a.vy *= -1;
        }

        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${a.hue}, ${a.alpha})`;
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 135) {
            const lineAlpha = (1 - dist / 135) * 0.22;
            ctx.beginPath();
            ctx.strokeStyle = `rgba(96, 165, 250, ${lineAlpha})`;
            ctx.lineWidth = 0.8;
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      if (!prefersReducedMotion) {
        frameId = requestAnimationFrame(drawFrame);
      }
    };

    resize();
    drawFrame();

    const resizeObserver =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(resize) : null;
    if (resizeObserver && canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement);
    }

    return () => {
      if (frameId) cancelAnimationFrame(frameId);
      if (resizeObserver) resizeObserver.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} className="cyber-modal-canvas" aria-hidden="true" />;
}

function AnimatedPercent({ value }) {
  const [shown, setShown] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let rafId = null;
    const duration = prefersReducedMotion ? 0 : 850;
    const startTime = performance.now();

    const step = (now) => {
      const t = duration === 0 ? 1 : Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setShown(value * eased);
      if (t < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [value]);

  return (
    <div
      className="leetcode-percent-pill"
      aria-label={`${value.toFixed(1)} percent solved`}
    >
      {shown.toFixed(1)}%
    </div>
  );
}

function LeetcodeModal({ isOpen, onClose }) {
  const [activeTab, setActiveTab] = useState("dynamic");
  const [stats, setStats] = useState(FALLBACK_STATS);
  const [loading, setLoading] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(null);

  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  const handleManualRefresh = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchLeetcodeProfile();
      if (data) {
        setStats((prev) => mergeProfileStats(prev, data));
        setLastUpdated(formatSyncTime());
      }
    } catch {
      // Fallback data preserved
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const controller = new AbortController();

    (async () => {
      try {
        const data = await fetchLeetcodeProfile(controller.signal);
        if (data && !controller.signal.aborted) {
          setStats((prev) => mergeProfileStats(prev, data));
          setLastUpdated(formatSyncTime());
        }
      } catch {
        // Fallback data preserved
      }
    })();

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onCloseRef.current();
    };

    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      controller.abort();
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "auto";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const rawPercent =
    stats.totalQuestions > 0
      ? (stats.totalSolved / stats.totalQuestions) * 100
      : 0;
  const solvedPercent = Math.min(100, Math.max(0, rawPercent));

  const easyPercent =
    stats.totalEasy > 0
      ? Math.min(100, Math.round((stats.easySolved / stats.totalEasy) * 100))
      : 0;
  const mediumPercent =
    stats.totalMedium > 0
      ? Math.min(100, Math.round((stats.mediumSolved / stats.totalMedium) * 100))
      : 0;
  const hardPercent =
    stats.totalHard > 0
      ? Math.min(100, Math.round((stats.hardSolved / stats.totalHard) * 100))
      : 0;

  const visualRingPercent =
    solvedPercent > 0 ? Math.max(4, solvedPercent) : 0;
  const ringDashOffset =
    RING_CIRCUMFERENCE * (1 - visualRingPercent / 100);

  const easyWidth = `${stats.easySolved > 0 ? Math.max(4, easyPercent) : 0}%`;
  const mediumWidth = `${stats.mediumSolved > 0 ? Math.max(3, mediumPercent) : 0}%`;
  const hardWidth =
    stats.hardSolved === 0 ? "8px" : `${Math.max(3, hardPercent)}%`;

  return (
    <div className="leetcode-modal-overlay" onClick={onClose}>
      <div
        className="leetcode-modal-container"
        role="dialog"
        aria-modal="true"
        aria-labelledby="leetcode-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <ModalCyberCanvas />

        {/* Modal Header */}
        <div className="leetcode-modal-header">
          <div className="leetcode-user-info">
            <div className="leetcode-hex-badge" aria-hidden="true">
              <svg
                className="leetcode-hex-svg"
                viewBox="0 0 64 64"
                fill="none"
              >
                <defs>
                  <linearGradient
                    id="hexNeonGrad"
                    x1="6"
                    y1="4"
                    x2="58"
                    y2="60"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop offset="0%" stopColor="#a855f7" />
                    <stop offset="50%" stopColor="#3b82f6" />
                    <stop offset="100%" stopColor="#22d3ee" />
                  </linearGradient>
                </defs>
                <polygon
                  points="32,4 57,18 57,46 32,60 7,46 7,18"
                  fill="rgba(12, 16, 34, 0.92)"
                  stroke="url(#hexNeonGrad)"
                  strokeWidth="2.4"
                />
              </svg>
              <SiLeetcode className="leetcode-hex-icon" />
            </div>

            <div>
              <div className="leetcode-username-row">
                <h3 id="leetcode-modal-title">Parthiban__S</h3>
                <MdVerified
                  className="leetcode-verified-badge"
                  title="Verified LeetCode Profile"
                  aria-label="Verified profile"
                />
              </div>
              <p className="leetcode-live-tag">
                <span className="live-pulse"></span>
                <span>Day-by-Day Dynamic Sync</span>
                {lastUpdated && (
                  <span className="leetcode-updated-time">
                    • Updated at {lastUpdated}
                  </span>
                )}
              </p>
            </div>
          </div>

          <div className="leetcode-header-actions">
            <button
              type="button"
              className="leetcode-refresh-btn"
              onClick={handleManualRefresh}
              title="Refresh live stats"
              aria-label="Refresh live stats"
              disabled={loading}
            >
              <FaRotate className={loading ? "spin-icon" : ""} />
            </button>
            <button
              type="button"
              className="leetcode-close-btn"
              onClick={onClose}
              aria-label="Close modal"
              title="Close modal"
            >
              <FaXmark />
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="leetcode-tabs" role="tablist" aria-label="LeetCode Views">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "dynamic"}
            className={`leetcode-tab-btn ${activeTab === "dynamic" ? "active" : ""}`}
            onClick={() => setActiveTab("dynamic")}
          >
            <FaBolt className="tab-icon" />
            <span>Live Dynamic Progress</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "image"}
            className={`leetcode-tab-btn ${activeTab === "image" ? "active" : ""}`}
            onClick={() => setActiveTab("image")}
          >
            <FaImage className="tab-icon tab-icon-cyan" />
            <span>Profile Screenshot</span>
          </button>
        </div>

        {/* Modal Body */}
        <div className="leetcode-modal-body">
          {activeTab === "dynamic" ? (
            <div className="leetcode-dynamic-content" key="dynamic-tab">
              {/* Main Progress Dashboard Card */}
              <div className="leetcode-summary-row">
                <svg
                  className="summary-wave-bg"
                  viewBox="0 0 420 120"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="waveAreaGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="rgba(56, 189, 248, 0.25)" />
                      <stop offset="100%" stopColor="rgba(56, 189, 248, 0)" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M0,115 L65,98 L125,108 L185,84 L240,95 L295,62 L355,78 L420,38 L420,120 L0,120 Z"
                    fill="url(#waveAreaGrad)"
                  />
                  <path
                    d="M0,115 L65,98 L125,108 L185,84 L240,95 L295,62 L355,78 L420,38"
                    fill="none"
                    stroke="rgba(56, 189, 248, 0.38)"
                    strokeWidth="1.5"
                  />
                </svg>

                {/* Left: Circular Progress Ring */}
                <div className="leetcode-circle-stat">
                  <div className="leetcode-ring-wrapper">
                    <svg
                      className="leetcode-ring-svg"
                      viewBox="0 0 168 168"
                      aria-hidden="true"
                    >
                      <defs>
                        <linearGradient
                          id="cyberRingGrad"
                          x1="0%"
                          y1="0%"
                          x2="100%"
                          y2="100%"
                        >
                          <stop offset="0%" stopColor="#22d3ee" />
                          <stop offset="45%" stopColor="#a855f7" />
                          <stop offset="100%" stopColor="#ec4899" />
                        </linearGradient>
                        <linearGradient
                          id="cyberAmbientGrad"
                          x1="0%"
                          y1="100%"
                          x2="100%"
                          y2="0%"
                        >
                          <stop offset="0%" stopColor="rgba(168, 85, 247, 0.35)" />
                          <stop offset="50%" stopColor="rgba(56, 189, 248, 0.2)" />
                          <stop offset="100%" stopColor="rgba(236, 72, 153, 0.38)" />
                        </linearGradient>
                      </defs>

                      <circle
                        className="ring-ambient-halo"
                        cx="84"
                        cy="84"
                        r="77"
                        fill="none"
                        stroke="url(#cyberAmbientGrad)"
                        strokeWidth="2"
                      />
                      <circle
                        className="ring-track"
                        cx="84"
                        cy="84"
                        r={RING_RADIUS}
                        fill="none"
                        strokeWidth="10"
                      />
                      <circle
                        className="ring-progress-arc"
                        cx="84"
                        cy="84"
                        r={RING_RADIUS}
                        fill="none"
                        stroke="url(#cyberRingGrad)"
                        strokeWidth="10"
                        strokeLinecap="round"
                        strokeDasharray={RING_CIRCUMFERENCE}
                        strokeDashoffset={ringDashOffset}
                        transform="rotate(-90 84 84)"
                      />
                    </svg>

                    <div className="leetcode-ring-center">
                      <div className="leetcode-big-number">{stats.totalSolved}</div>
                      <div className="leetcode-subtext">
                        /{stats.totalQuestions} Solved
                      </div>
                      <AnimatedPercent value={solvedPercent} />
                    </div>
                  </div>

                  <div className="leetcode-solved-badge">
                    <FaCheck />
                    <span>Day-by-Day Progress</span>
                  </div>
                </div>

                {/* Right: Difficulty Progress Bars */}
                <div className="leetcode-bars-container">
                  <div className="leetcode-bar-item easy">
                    <div className="bar-labels">
                      <span className="bar-title">Easy</span>
                      <span className="bar-count">
                        <strong>{stats.easySolved}</strong> / {stats.totalEasy}
                      </span>
                    </div>
                    <div className="progress-track">
                      <div
                        className="progress-fill easy"
                        style={{ width: easyWidth }}
                      ></div>
                    </div>
                  </div>

                  <div className="leetcode-bar-item medium">
                    <div className="bar-labels">
                      <span className="bar-title">Medium</span>
                      <span className="bar-count">
                        <strong>{stats.mediumSolved}</strong> / {stats.totalMedium}
                      </span>
                    </div>
                    <div className="progress-track">
                      <div
                        className="progress-fill medium"
                        style={{ width: mediumWidth }}
                      ></div>
                    </div>
                  </div>

                  <div className="leetcode-bar-item hard">
                    <div className="bar-labels">
                      <span className="bar-title">Hard</span>
                      <span className="bar-count">
                        <strong>{stats.hardSolved}</strong> / {stats.totalHard}
                      </span>
                    </div>
                    <div className="progress-track">
                      <div
                        className="progress-fill hard"
                        style={{ width: hardWidth }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Three Cyber Statistics Cards */}
              <div className="leetcode-metrics-grid">
                <div className="metric-box metric-rank">
                  <div className="metric-content">
                    <div className="metric-icon-wrap metric-icon-blue">
                      <FaTrophy className="metric-icon" />
                    </div>
                    <div>
                      <div className="metric-label">Global Rank</div>
                      <div className="metric-value">
                        #{Number(stats.ranking).toLocaleString("en-IN")}
                      </div>
                    </div>
                  </div>
                  <div className="metric-bar-graph" aria-hidden="true">
                    {RANK_BAR_HEIGHTS.map((h, idx) => (
                      <span
                        key={idx}
                        className="rank-bar"
                        style={{
                          height: `${h}%`,
                          animationDelay: `${idx * 0.08}s`,
                        }}
                      />
                    ))}
                  </div>
                </div>

                <div className="metric-box metric-badge">
                  <div className="metric-content">
                    <div className="metric-icon-wrap metric-icon-purple">
                      <FaAward className="metric-icon" />
                    </div>
                    <div>
                      <div className="metric-label">Recent Badge</div>
                      <div className="metric-value">{stats.recentBadge}</div>
                    </div>
                  </div>
                  <div className="badge-orbital-glow" aria-hidden="true"></div>
                </div>

                <div className="metric-box metric-streak">
                  <div className="metric-content">
                    <div className="metric-icon-wrap metric-icon-orange">
                      <FaFire className="metric-icon" />
                    </div>
                    <div>
                      <div className="metric-label">Active Days & Streak</div>
                      <div className="metric-value">
                        {stats.activeDays} Days (Streak: {stats.streak})
                      </div>
                    </div>
                  </div>
                  <svg
                    className="streak-sparkline"
                    viewBox="0 0 220 34"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient id="streakWaveGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="rgba(249, 115, 22, 0.38)" />
                        <stop offset="100%" stopColor="rgba(249, 115, 22, 0)" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M0,30 L28,26 L54,28 L76,18 L98,25 L122,12 L145,22 L170,8 L194,18 L220,14 L220,34 L0,34 Z"
                      fill="url(#streakWaveGrad)"
                    />
                    <path
                      d="M0,30 L28,26 L54,28 L76,18 L98,25 L122,12 L145,22 L170,8 L194,18 L220,14"
                      fill="none"
                      stroke="rgba(251, 146, 60, 0.78)"
                      strokeWidth="1.5"
                    />
                  </svg>
                </div>
              </div>

              {/* Recent Solved Problems */}
              <div className="leetcode-recent-card">
                <div className="recent-header">
                  <h4>
                    <FaCode className="recent-code-icon" />
                    <span>Recent Solved Problems</span>
                  </h4>
                  <span className="realtime-badge">
                    <span className="realtime-dot"></span>
                    Real-time
                  </span>
                </div>

                <div className="recent-list">
                  {stats.recentSubmissions.map((sub, idx) => (
                    <div className="recent-item" key={`${sub.title}-${idx}`}>
                      <span className="recent-status-badge" aria-hidden="true">
                        <FaCheck />
                      </span>
                      <span className="recent-title">{sub.title}</span>
                      <span className="recent-trace" aria-hidden="true"></span>
                      <span className="recent-lang">{sub.lang}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="leetcode-screenshot-content" key="image-tab">
              <img
                src={leetcodeImg}
                alt="Parthiban LeetCode Profile Progress"
                className="leetcode-full-screenshot"
              />
            </div>
          )}
        </div>

        {/* Bottom CTA Footer */}
        <div className="leetcode-modal-footer">
          <a
            href={LEETCODE_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-leetcode-profile"
          >
            <FaRocket className="cta-rocket-icon" />
            <span>Open Official LeetCode Profile ↗</span>
          </a>
        </div>
      </div>
    </div>
  );
}

export default LeetcodeModal;
