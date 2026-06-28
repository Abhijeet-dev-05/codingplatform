import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import './LandingPage.css';

function LandingPage() {
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="landing-page">
      {/* ═══════════════════════════════════════════════════════════════
          NAVBAR
          ═══════════════════════════════════════════════════════════════ */}
      <nav className={`landing-nav ${scrolled ? 'scrolled' : ''}`}>
        <a href="/" className="landing-nav-logo">
          CodeArena
        </a>

        <div className="landing-nav-links">
          <a href="#features" className="landing-nav-link">Features</a>
          <a href="#how" className="landing-nav-link">How It Works</a>
          <a href="#showcase" className="landing-nav-link">Showcase</a>
        </div>

        <div className="landing-nav-actions">
          <button
            className="landing-btn-login"
            onClick={() => navigate('/login')}
          >
            Sign In
          </button>
          <button
            className="landing-btn-signup"
            onClick={() => navigate('/signup')}
          >
            Get Started
          </button>
        </div>
      </nav>

      {/* ═══════════════════════════════════════════════════════════════
          HERO SECTION
          ═══════════════════════════════════════════════════════════════ */}
      <section className="landing-hero">
        {/* Background Orbs */}
        <div className="landing-hero-bg">
          <div className="landing-hero-bg-orb"></div>
          <div className="landing-hero-bg-orb"></div>
          <div className="landing-hero-bg-orb"></div>
        </div>

        {/* Grid Pattern */}
        <div className="landing-hero-grid"></div>

        {/* Floating Particles */}
        <div className="landing-particles">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="landing-particle"></div>
          ))}
        </div>

        {/* Hero Content */}
        <div className="landing-hero-content">
          <div className="landing-hero-badge">
            <span className="landing-hero-badge-dot"></span>
            Welcome to CodeArena
          </div>

          <h1 className="landing-hero-title">
            Master Algorithms,
            <span className="landing-hero-title-line2">Ace Your Interviews</span>
          </h1>

          <p className="landing-hero-subtitle">
            The ultimate platform to practice coding problems, solve real-world challenges, 
            and land your <strong>dream job</strong> at top tech companies.
          </p>

          <div className="landing-hero-actions">
            <button
              className="landing-hero-btn-primary"
              onClick={() => navigate('/signup')}
            >
              <span>Get Started Free</span>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor">
                <path d="M7 10h6m0 0l-3-3m3 3l-3 3" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
            <button
              className="landing-hero-btn-secondary"
              onClick={() => navigate('/login')}
            >
              <span>Sign In</span>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor">
                <circle cx="10" cy="10" r="8" strokeWidth="1.5" />
                <path d="M10 7v3m0 3v2" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          {/* Trusted Badges */}
          <div className="landing-hero-trusted">
            <span className="landing-hero-trusted-label">Trusted by</span>
            <div className="landing-hero-tech-badges">
              <span className="landing-tech-badge">React</span>
              <span className="landing-tech-badge">Node.js</span>
              <span className="landing-tech-badge">MongoDB</span>
              <span className="landing-tech-badge">Redis</span>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          STATS BAR
          ═══════════════════════════════════════════════════════════════ */}
      <section className="landing-stats-bar">
        <div className="landing-stats-bar-inner">
          <div className="landing-stat-item">
            <div className="landing-stat-number pink">500+</div>
            <div className="landing-stat-desc">Coding Problems</div>
          </div>
          <div className="landing-stat-item">
            <div className="landing-stat-number purple">50K+</div>
            <div className="landing-stat-desc">Active Users</div>
          </div>
          <div className="landing-stat-item">
            <div className="landing-stat-number cyan">10K+</div>
            <div className="landing-stat-desc">Success Stories</div>
          </div>
          <div className="landing-stat-item">
            <div className="landing-stat-number green">95%</div>
            <div className="landing-stat-desc">Interview Success</div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          FEATURES SECTION
          ═══════════════════════════════════════════════════════════════ */}
      <section id="features" className="landing-features">
        <div className="landing-section-header">
          <div className="landing-section-label">
            ✨ Our Features
          </div>
          <h2 className="landing-section-title">
            Everything you need to <span className="landing-section-title-accent">succeed</span>
          </h2>
          <p className="landing-section-subtitle">
            Comprehensive tools designed to help you master algorithms and prepare for technical interviews
          </p>
        </div>

        <div className="landing-features-grid">
          {/* Feature 1 */}
          <div className="landing-feature-card" data-color="pink">
            <div className="landing-feature-icon pink">📝</div>
            <h3 className="landing-feature-title">Interactive Problems</h3>
            <p className="landing-feature-desc">
              Solve curated coding problems with real-time feedback and detailed solutions
            </p>
          </div>

          {/* Feature 2 */}
          <div className="landing-feature-card" data-color="purple">
            <div className="landing-feature-icon purple">🎥</div>
            <h3 className="landing-feature-title">Video Solutions</h3>
            <p className="landing-feature-desc">
              Learn from expert walkthroughs explaining optimal approaches and techniques
            </p>
          </div>

          {/* Feature 3 */}
          <div className="landing-feature-card" data-color="cyan">
            <div className="landing-feature-icon cyan">🤖</div>
            <h3 className="landing-feature-title">AI Interview Coach</h3>
            <p className="landing-feature-desc">
              Practice mock interviews with AI that provides instant feedback and tips
            </p>
          </div>

          {/* Feature 4 */}
          <div className="landing-feature-card" data-color="green">
            <div className="landing-feature-icon green">🗂️</div>
            <h3 className="landing-feature-title">Smart Organization</h3>
            <p className="landing-feature-desc">
              Track progress, bookmark problems, and organize solutions by topics and difficulty
            </p>
          </div>

          {/* Feature 5 */}
          <div className="landing-feature-card" data-color="amber">
            <div className="landing-feature-icon amber">📊</div>
            <h3 className="landing-feature-title">Performance Analytics</h3>
            <p className="landing-feature-desc">
              Get detailed insights into your progress, weak areas, and improvement recommendations
            </p>
          </div>

          {/* Feature 6 */}
          <div className="landing-feature-card" data-color="indigo">
            <div className="landing-feature-icon indigo">🚀</div>
            <h3 className="landing-feature-title">Career Guidance</h3>
            <p className="landing-feature-desc">
              Personalized roadmaps and strategies to land your dream job at top companies
            </p>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          CODE EDITOR SHOWCASE
          ═══════════════════════════════════════════════════════════════ */}
      <section id="showcase" className="landing-showcase">
        <div className="landing-showcase-layout">
          <div className="landing-showcase-text">
            <h2 className="landing-showcase-title">
              Code with Confidence
            </h2>
            <p className="landing-showcase-desc">
              Our powerful code editor features syntax highlighting, auto-completion, and instant execution with support for multiple programming languages.
            </p>
            <div className="landing-showcase-features">
              <div className="landing-showcase-feature">
                <div className="landing-showcase-check pink">✓</div>
                <span className="landing-showcase-feature-text">Multi-language support (Java, Python, C++, JavaScript)</span>
              </div>
              <div className="landing-showcase-feature">
                <div className="landing-showcase-check purple">✓</div>
                <span className="landing-showcase-feature-text">Real-time compilation and execution</span>
              </div>
              <div className="landing-showcase-feature">
                <div className="landing-showcase-check cyan">✓</div>
                <span className="landing-showcase-feature-text">Advanced debugging tools</span>
              </div>
              <div className="landing-showcase-feature">
                <div className="landing-showcase-check green">✓</div>
                <span className="landing-showcase-feature-text">Customizable IDE with themes</span>
              </div>
            </div>
          </div>

          <div className="landing-code-editor">
            <div className="landing-code-editor-header">
              <div className="landing-code-editor-dots">
                <div className="landing-code-editor-dot"></div>
                <div className="landing-code-editor-dot"></div>
                <div className="landing-code-editor-dot"></div>
              </div>
              <span className="landing-code-editor-tab">twoSum.js</span>
            </div>
            <div className="landing-code-editor-body">
              <div className="landing-code-line">
                <span className="landing-code-line-number">1</span>
                <span className="landing-code-line-content">
                  <span className="code-keyword">function</span> <span className="code-function">twoSum</span>
                  <span className="code-bracket">(</span><span className="code-param">nums</span><span className="code-bracket">,</span> <span className="code-param">target</span><span className="code-bracket">)</span> <span className="code-bracket">{'{}'}</span>
                </span>
              </div>
              <div className="landing-code-line">
                <span className="landing-code-line-number">2</span>
                <span className="landing-code-line-content">
                  <span className="code-keyword">const</span> <span className="code-param">map</span> <span className="code-operator">=</span> <span className="code-keyword">new</span> <span className="code-function">Map</span><span className="code-bracket">()</span>
                </span>
              </div>
              <div className="landing-code-line">
                <span className="landing-code-line-number">3</span>
                <span className="landing-code-line-content"></span>
              </div>
              <div className="landing-code-line">
                <span className="landing-code-line-number">4</span>
                <span className="landing-code-line-content">
                  <span className="code-keyword">for</span> <span className="code-bracket">(</span><span className="code-keyword">let</span> <span className="code-param">i</span> <span className="code-operator">=</span> <span className="code-number">0</span><span className="code-bracket">;</span> <span className="code-param">i</span> <span className="code-operator">&lt;</span> <span className="code-param">nums</span><span className="code-bracket">.</span><span className="code-param">length</span><span className="code-bracket">;</span> <span className="code-param">i</span><span className="code-operator">++</span><span className="code-bracket">)</span> <span className="code-bracket">{'{}'}</span>
                </span>
              </div>
              <div className="landing-code-line">
                <span className="landing-code-line-number">5</span>
                <span className="landing-code-line-content">
                  <span className="code-keyword">const</span> <span className="code-param">complement</span> <span className="code-operator">=</span> <span className="code-param">target</span> <span className="code-operator">-</span> <span className="code-param">nums</span><span className="code-bracket">[</span><span className="code-param">i</span><span className="code-bracket">]</span>
                </span>
              </div>
              <div className="landing-code-line">
                <span className="landing-code-line-number">6</span>
                <span className="landing-code-line-content">
                  <span className="code-keyword">if</span> <span className="code-bracket">(</span><span className="code-param">map</span><span className="code-bracket">.</span><span className="code-function">has</span><span className="code-bracket">(</span><span className="code-param">complement</span><span className="code-bracket">))</span> <span className="code-return">return</span> <span className="code-bracket">[</span><span className="code-param">map</span><span className="code-bracket">.</span><span className="code-function">get</span><span className="code-bracket">(</span><span className="code-param">complement</span><span className="code-bracket">),</span> <span className="code-param">i</span><span className="code-bracket">]</span>
                </span>
              </div>
              <div className="landing-code-line">
                <span className="landing-code-line-number">7</span>
                <span className="landing-code-line-content">
                  <span className="code-param">map</span><span className="code-bracket">.</span><span className="code-function">set</span><span className="code-bracket">(</span><span className="code-param">nums</span><span className="code-bracket">[</span><span className="code-param">i</span><span className="code-bracket">],</span> <span className="code-param">i</span><span className="code-bracket">)</span>
                </span>
              </div>
              <div className="landing-code-line">
                <span className="landing-code-line-number">8</span>
                <span className="landing-code-line-content">
                  <span className="code-bracket">{'}'}</span>
                </span>
              </div>
              <div className="landing-code-line">
                <span className="landing-code-line-number">9</span>
                <span className="landing-code-line-content">
                  <span className="code-bracket">{'}'}</span>
                </span>
              </div>

              <div className="landing-code-result">
                <div className="landing-code-result-icon">✓</div>
                <span className="landing-code-result-text">Accepted!</span>
                <span className="landing-code-result-detail">Runtime: 56ms | Memory: 42.1MB</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          HOW IT WORKS
          ═══════════════════════════════════════════════════════════════ */}
      <section id="how" className="landing-how">
        <div className="landing-how-inner">
          <div className="landing-section-header" style={{ marginBottom: '3.5rem' }}>
            <div className="landing-section-label">
              📚 Getting Started
            </div>
            <h2 className="landing-section-title">
              Start your journey in <span className="landing-section-title-accent">3 steps</span>
            </h2>
          </div>

          <div className="landing-how-steps">
            <div className="landing-how-step">
              <div className="landing-how-step-number">1</div>
              <h3 className="landing-how-step-title">Create Account</h3>
              <p className="landing-how-step-desc">
                Sign up with your email or Google account. It takes less than a minute!
              </p>
            </div>
            <div className="landing-how-step">
              <div className="landing-how-step-number">2</div>
              <h3 className="landing-how-step-title">Choose Problems</h3>
              <p className="landing-how-step-desc">
                Browse our curated collection of problems or follow our structured learning paths.
              </p>
            </div>
            <div className="landing-how-step">
              <div className="landing-how-step-number">3</div>
              <h3 className="landing-how-step-title">Get Hired!</h3>
              <p className="landing-how-step-desc">
                Master algorithms and land your dream job with our AI coaching and guidance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          CTA SECTION
          ═══════════════════════════════════════════════════════════════ */}
      <section className="landing-cta">
        <div className="landing-cta-content">
          <h2 className="landing-cta-title">
            Ready to Transform Your Coding Skills?
          </h2>
          <p className="landing-cta-desc">
            Join thousands of developers who've already started their journey. No credit card required!
          </p>
          <button
            className="landing-cta-btn"
            onClick={() => navigate('/signup')}
          >
            <span>Get Started Now</span>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor">
              <path d="M7 10h6m0 0l-3-3m3 3l-3 3" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
          <p className="landing-cta-note">
            ✨ Join our community of 50K+ developers learning together
          </p>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          FOOTER
          ═══════════════════════════════════════════════════════════════ */}
      <footer className="landing-footer">
        <div className="landing-footer-inner">
          <div className="landing-footer-brand">
            <div className="landing-footer-logo">CodeArena</div>
            <div className="landing-footer-tagline">Master algorithms, ace interviews</div>
          </div>
          <div className="landing-footer-links">
            <a href="#features" className="landing-footer-link">Features</a>
            <a href="#showcase" className="landing-footer-link">Showcase</a>
            <a href="#how" className="landing-footer-link">How It Works</a>
            <a href="/login" className="landing-footer-link">Sign In</a>
          </div>
          <div className="landing-footer-copy">
            © 2024 CodeArena. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

export default LandingPage;
