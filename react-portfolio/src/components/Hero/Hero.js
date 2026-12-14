import React, { useRef, useEffect, useState, memo } from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import Icon from '../Icon/Icon';
import './Hero.css';

const ROLES = ['Full Stack Developer', 'Data Science Architect', 'DBA Expert', 'AI Engineer'];

// Deterministic particle coordinates prevent re-render layout shifts and jitter
const PARTICLES = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  left: `${((i * 37 + 13) % 94) + 3}%`,
  top: `${((i * 53 + 19) % 88) + 6}%`,
  animationDelay: `${((i * 1.3) % 7).toFixed(2)}s`,
  animationDuration: `${(7 + (i % 6) * 1.2).toFixed(2)}s`,
  size: `${2 + (i % 3)}px`,
}));

const TypewriterRole = memo(() => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState(ROLES[0]);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = ROLES[roleIndex];
    let timeout;
    if (!isDeleting && displayedText.length < current.length) {
      timeout = setTimeout(() => setDisplayedText(current.slice(0, displayedText.length + 1)), 80);
    } else if (!isDeleting && displayedText.length === current.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayedText.length > 0) {
      timeout = setTimeout(() => setDisplayedText(current.slice(0, displayedText.length - 1)), 45);
    } else if (isDeleting && displayedText.length === 0) {
      setIsDeleting(false);
      setRoleIndex((i) => (i + 1) % ROLES.length);
    }
    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, roleIndex]);

  return (
    <div className="typewriter-block">
      <span className="tw-prefix">{'<'}</span>
      <span className="tw-text">{displayedText}</span>
      <span className="tw-cursor" aria-hidden="true">|</span>
      <span className="tw-suffix">{'/>'}</span>
    </div>
  );
});

const Hero = () => {
  const containerRef = useRef(null);

  // Mouse parallax (pure GPU transform via Framer Motion values, zero React re-renders)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { damping: 50, stiffness: 300 });
  const smoothY = useSpring(mouseY, { damping: 50, stiffness: 300 });
  const bgX = useTransform(smoothX, [-0.5, 0.5], ['-3%', '3%']);
  const bgY = useTransform(smoothY, [-0.5, 0.5], ['-3%', '3%']);
  const tiltX = useTransform(smoothY, [-0.5, 0.5], ['8deg', '-8deg']);
  const tiltY = useTransform(smoothX, [-0.5, 0.5], ['-8deg', '8deg']);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const isTouchOnly =
      !window.matchMedia('(pointer: fine)').matches &&
      window.matchMedia('(pointer: coarse)').matches;
    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isTouchOnly || isReduced) return;

    const handleMouseMove = (e) => {
      const { innerWidth, innerHeight } = window;
      mouseX.set((e.clientX / innerWidth) - 0.5);
      mouseY.set((e.clientY / innerHeight) - 0.5);
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <section id="home" className="ultra-hero-section" ref={containerRef}>

      {/* Animated Background */}
      <motion.div className="hero-cyber-bg" style={{ x: bgX, y: bgY }}>
        <div className="grid-floor"></div>
        <div className="noise-overlay"></div>
        <div className="bg-glow glow-purple"></div>
        <div className="bg-glow glow-cyan"></div>
        <div className="bg-glow glow-pink"></div>
      </motion.div>

      {/* Floating particles */}
      <div className="particles-container" aria-hidden="true">
        {PARTICLES.map((p) => (
          <div
            key={p.id}
            className="particle"
            style={{
              left: p.left,
              top: p.top,
              animationDelay: p.animationDelay,
              animationDuration: p.animationDuration,
              width: p.size,
              height: p.size,
            }}
          ></div>
        ))}
      </div>

      <div className="hero-inner-wrap">

        {/* ====== LEFT: TEXT CONTENT ====== */}
        <div className="hero-text-col">

          {/* Status Badge */}
          <div className="hero-status-badge">
            <span className="live-dot"></span>
            <span>AVAILABLE FOR HIRE</span>
          </div>

          {/* Main Heading */}
          <div className="hero-heading-block">
            <p className="greeting-line">Hello, I'm</p>
            <h1 className="hero-name">
              <span className="name-top">Mr.</span>
              <span className="name-bottom-wrap">
                <span className="name-bottom">Pritish Jadhav</span>
                <span className="name-underline"></span>
              </span>
            </h1>
          </div>

          {/* Typewriter Role */}
          <TypewriterRole />

          {/* Description */}
          <p className="hero-description">
            Building scalable digital experiences by combining modern web technologies,
            data-driven systems, and robust database architecture.
          </p>

          {/* CTA Buttons */}
          <div className="hero-cta-row">
            <a href="#contact" className="btn-primary-hero">
              <span>Initialize Contact</span>
              <Icon name="fas fa-satellite-dish" />
              <div className="btn-shine"></div>
            </a>
            <a href="#about" className="btn-secondary-hero">
              <span>View Core Logs</span>
              <Icon name="fas fa-terminal" />
            </a>
          </div>

          {/* Social Row */}
          <div className="hero-social-row">
            <span className="social-label">CONNECT</span>
            <div className="social-line"></div>
            <a href="https://www.linkedin.com/in/pritish-jadhav-205141339?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
              target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="social-icon-btn">
              <Icon name="fab fa-linkedin-in" />
            </a>
            <a href="https://github.com/pritishjadhav" target="_blank" rel="noopener noreferrer"
              aria-label="GitHub" className="social-icon-btn">
              <Icon name="fab fa-github" />
            </a>
            <a href="https://x.com/Pritish2006" target="_blank" rel="noopener noreferrer"
              aria-label="Twitter / X" className="social-icon-btn">
              <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
            <a href="https://www.instagram.com/jadhav_pritish_26?igsh=aDNmY2ZzdGk4aTVz"
              target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="social-icon-btn">
              <Icon name="fab fa-instagram" />
            </a>
          </div>

        </div>

        {/* ====== RIGHT: PROFILE VISUAL ====== */}
        <div className="hero-visual-col">

          <motion.div className="profile-3d-wrap" style={{ rotateX: tiltX, rotateY: tiltY }}>

            {/* Glowing aura rings */}
            <div className="aura-ring aura-1"></div>
            <div className="aura-ring aura-2"></div>
            <div className="aura-ring aura-3"></div>

            {/* Orbiting dot */}
            <div className="orbit-ring">
              <div className="orbit-dot"></div>
            </div>

            {/* Photo Card */}
            <div className="photo-card">
              <div className="photo-card-border-glow"></div>
              <picture className="profile-picture">
                <source
                  type="image/webp"
                  srcSet="/images/pritish-photo-480.webp 480w, /images/pritish-photo-640.webp 640w"
                  sizes="(max-width: 768px) 240px, 300px"
                />
                <img
                  ref={(el) => {
                    if (el) el.setAttribute('fetchpriority', 'high');
                  }}
                  src="/images/pritish-photo.jpg"
                  alt="Pritish Jadhav - Full Stack Developer and Software Developer"
                  className="profile-photo"
                  width="300"
                  height="380"
                  loading="eager"
                  decoding="async"
                />
              </picture>
              <div className="photo-scan-line"></div>
              <div className="photo-vignette"></div>

              {/* Corner brackets */}
              <div className="cb tl"></div>
              <div className="cb tr"></div>
              <div className="cb bl"></div>
              <div className="cb br"></div>

              {/* Inner label */}
              <div className="photo-label">
                <span className="dot-green"></span>
                PRITISH.JAV — ONLINE
              </div>
            </div>

            {/* Floating badge 1 */}
            <motion.div className="float-badge badge-tl"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}>
              <div className="badge-icon"><Icon name="fas fa-code" /></div>
              <div className="badge-info">
                <div className="badge-main">FULL STACK</div>
                <div className="badge-sub">Developer</div>
              </div>
            </motion.div>

            {/* Floating badge 2 */}
            <motion.div className="float-badge badge-br"
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}>
              <div className="badge-icon badge-icon-cyan"><Icon name="fas fa-brain" /></div>
              <div className="badge-info">
                <div className="badge-main">AI + DATA</div>
                <div className="badge-sub">Architecture</div>
              </div>
            </motion.div>

          </motion.div>
        </div>
      </div>

      {/* ====== STATS BAR ====== */}
      <div className="hero-stats-bar">
        <div className="stat-item">
          <span className="stat-val">10<span className="stat-plus">+</span></span>
          <span className="stat-lbl">Projects</span>
        </div>
        <div className="stat-divider"></div>
        <div className="stat-item">
          <span className="stat-val">2<span className="stat-plus">+</span></span>
          <span className="stat-lbl">Years Exp.</span>
        </div>
        <div className="stat-divider"></div>
        <div className="stat-item">
          <span className="stat-val">5<span className="stat-plus">+</span></span>
          <span className="stat-lbl">Tech Domains</span>
        </div>
        <div className="stat-divider"></div>
        <div className="stat-item">
          <span className="stat-val">100<span className="stat-plus">%</span></span>
          <span className="stat-lbl">Dedication</span>
        </div>
      </div>

    </section>
  );
};

export default Hero;
