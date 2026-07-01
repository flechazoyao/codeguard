<template>
  <div class="landing-page">
    <nav class="navbar" :class="{ scrolled: isScrolled }">
      <div class="nav-inner">
        <div class="nav-left">
          <div class="brand">
            <div class="brand-logo">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                <path d="m9 12 2 2 4-4" />
              </svg>
            </div>
            <span class="brand-text">CodeGuard</span>
          </div>
          <div class="nav-links">
            <a href="javascript:void(0)" class="nav-link" @click="scrollToSection('features')"
              >Features</a
            >
            <a href="javascript:void(0)" class="nav-link" @click="scrollToSection('comparison')"
              >Comparison</a
            >
            <a href="javascript:void(0)" class="nav-link" @click="scrollToSection('integrations')"
              >Integrations</a
            >
            <a href="javascript:void(0)" class="nav-link" @click="scrollToSection('docs')">Docs</a>
          </div>
        </div>
        <div class="nav-right">
          <router-link to="/codeguard/dashboard" class="nav-cta">
            <span>Try Demo</span>
            <svg class="cta-arrow" viewBox="0 0 20 20" fill="none">
              <path
                d="M4 10h12m0 0-4-4m4 4-4 4"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </router-link>
        </div>
        <button class="mobile-toggle" @click="toggleMobileMenu">
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>

    <section class="hero">
      <div class="hero-bg">
        <div class="bg-orb orb-1"></div>
        <div class="bg-orb orb-2"></div>
        <div class="bg-orb orb-3"></div>
        <div class="bg-grid"></div>
      </div>
      <div class="hero-container">
        <div class="hero-content">
          <div class="hero-label">
            <span class="label-dot"></span>
            <span>AI-Powered Code Quality Platform</span>
          </div>
          <h1 class="hero-title">
            Ship clean code
            <span class="gradient-text">faster than ever</span>
          </h1>
          <p class="hero-desc">
            Real-time AI code validation with visual rule editor. Catch security vulnerabilities,
            performance issues, and style violations before they reach production.
          </p>
          <div class="hero-actions">
            <router-link to="/codeguard/dashboard" class="btn-primary">
              <span>Start for free</span>
              <svg viewBox="0 0 20 20" fill="none">
                <path
                  d="M4 10h12m0 0-4-4m4 4-4 4"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </router-link>
            <a href="javascript:void(0)" class="btn-ghost" @click="scrollToSection('demo')">
              <svg viewBox="0 0 20 20" fill="none">
                <circle cx="10" cy="10" r="9" stroke="currentColor" stroke-width="1.5" />
                <path d="M8 7l6 3-6 3V7z" fill="currentColor" />
              </svg>
              <span>Watch demo</span>
            </a>
          </div>
          <div class="hero-meta">
            <div class="meta-item">
              <div class="meta-value">99.9%</div>
              <div class="meta-label">Detection accuracy</div>
            </div>
            <div class="meta-divider"></div>
            <div class="meta-item">
              <div class="meta-value">&lt;50ms</div>
              <div class="meta-label">Scan time</div>
            </div>
            <div class="meta-divider"></div>
            <div class="meta-item">
              <div class="meta-value">1000+</div>
              <div class="meta-label">Built-in rules</div>
            </div>
          </div>
        </div>
        <div class="hero-visual" id="demo">
          <div class="demo-card">
            <div class="demo-header">
              <div class="demo-dots">
                <span></span>
                <span></span>
                <span></span>
              </div>
              <div class="demo-tab">
                <svg viewBox="0 0 16 16" fill="none">
                  <path
                    d="M8 1l1.8 5.5H15l-4.4 3.2 1.7 5.3L8 11.5 3.7 15l1.7-5.3L1 6.5h5.2L8 1z"
                    stroke="currentColor"
                    stroke-width="1.3"
                    stroke-linejoin="round"
                  />
                </svg>
                user.service.ts
              </div>
              <div class="demo-lang">TypeScript</div>
            </div>
            <div class="demo-body">
              <div class="code-lines">
                <div
                  v-for="(line, idx) in codeLines"
                  :key="idx"
                  class="code-line"
                  :class="{ 'line-error': line.error }"
                >
                  <span class="line-num">{{ idx + 1 }}</span>
                  <span class="line-code" v-html="line.content"></span>
                </div>
              </div>
            </div>
            <div class="demo-alert">
              <div class="alert-icon">
                <svg viewBox="0 0 20 20" fill="none">
                  <path
                    d="M10 11V6M10 14h.01M9.21 3.22 1.82 16a2 2 0 0 0 1.71 3h12.94a2 2 0 0 0 1.71-3L10.79 3.22a2 2 0 0 0-1.58-.9H9.79a2 2 0 0 0-.58.9z"
                    stroke="currentColor"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </div>
              <div class="alert-content">
                <div class="alert-title">SQL Injection Risk</div>
                <div class="alert-desc"
                  >Use parameterized queries instead of string interpolation</div
                >
              </div>
              <div class="alert-action">
                <span>Auto-fix</span>
                <svg viewBox="0 0 16 16" fill="none">
                  <path
                    d="M4 8h8m0 0-3-3m3 3-3 3"
                    stroke="currentColor"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </div>
            </div>
          </div>
          <div class="float-card card-1">
            <div class="fc-icon success">
              <svg viewBox="0 0 20 20" fill="none">
                <path
                  d="m5 10 3 3 7-7"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </div>
            <div class="fc-content">
              <div class="fc-value">1,284</div>
              <div class="fc-label">Issues Fixed</div>
            </div>
          </div>
          <div class="float-card card-2">
            <div class="fc-icon info">
              <svg viewBox="0 0 20 20" fill="none">
                <path
                  d="M10 4v6m0 4h.01M20 10a10 10 0 1 1-20 0 10 10 0 0 1 20 0z"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-linecap="round"
                />
              </svg>
            </div>
            <div class="fc-content">
              <div class="fc-value">+34%</div>
              <div class="fc-label">Code Quality</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="features" id="features">
      <div class="container">
        <div class="section-head">
          <div class="section-tag">Features</div>
          <h2 class="section-title"
            >Everything you need for <span class="gradient-text">clean code</span></h2
          >
          <p class="section-desc"
            >Powerful tools to help your team write better, safer, and more maintainable code.</p
          >
        </div>
        <div class="features-grid">
          <div class="feature-card" v-for="(f, i) in features" :key="i">
            <div class="feature-icon" :style="{ background: f.gradient }">
              <span v-html="f.icon"></span>
            </div>
            <h3 class="feature-title">{{ f.title }}</h3>
            <p class="feature-desc">{{ f.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="comparison" id="comparison">
      <div class="container">
        <div class="section-head">
          <div class="section-tag">Comparison</div>
          <h2 class="section-title">Why choose <span class="gradient-text">CodeGuard</span></h2>
          <p class="section-desc">See how we stack up against traditional linting tools.</p>
        </div>
        <div class="compare-wrap">
          <div class="compare-table">
            <div class="compare-row header">
              <div class="compare-cell name">Feature</div>
              <div class="compare-cell ours">
                <span class="our-badge">CodeGuard</span>
              </div>
              <div class="compare-cell">ESLint</div>
              <div class="compare-cell">SonarQube</div>
            </div>
            <div class="compare-row" v-for="(row, i) in comparisonData" :key="i">
              <div class="compare-cell name">{{ row.feature }}</div>
              <div class="compare-cell ours">
                <span v-if="row.codeguard" class="check ours">
                  <svg viewBox="0 0 16 16" fill="none">
                    <path
                      d="m3 8 3 3 7-7"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                </span>
                <span v-else class="dash">—</span>
              </div>
              <div class="compare-cell">
                <span v-if="row.eslint" class="check">
                  <svg viewBox="0 0 16 16" fill="none">
                    <path
                      d="m3 8 3 3 7-7"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                </span>
                <span v-else class="dash">—</span>
              </div>
              <div class="compare-cell">
                <span v-if="row.sonarqube" class="check">
                  <svg viewBox="0 0 16 16" fill="none">
                    <path
                      d="m3 8 3 3 7-7"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                </span>
                <span v-else class="dash">—</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="integrations" id="integrations">
      <div class="container">
        <div class="section-head">
          <div class="section-tag">Integrations</div>
          <h2 class="section-title">Works with <span class="gradient-text">your stack</span></h2>
          <p class="section-desc">Seamlessly integrate with the tools your team already uses.</p>
        </div>
        <div class="int-grid">
          <div class="int-item" v-for="(item, i) in integrations" :key="i">
            <div class="int-icon">{{ item.icon }}</div>
            <span class="int-name">{{ item.name }}</span>
          </div>
        </div>
      </div>
    </section>

    <section class="docs" id="docs">
      <div class="container">
        <div class="docs-card">
          <div class="docs-left">
            <div class="docs-icon">
              <svg viewBox="0 0 40 40" fill="none">
                <rect x="4" y="4" width="32" height="32" rx="8" fill="url(#docs-g)" />
                <path
                  d="M14 12h12M14 20h12M14 28h8"
                  stroke="white"
                  stroke-width="2"
                  stroke-linecap="round"
                />
                <defs>
                  <linearGradient
                    id="docs-g"
                    x1="4"
                    y1="4"
                    x2="36"
                    y2="36"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stop-color="#6366f1" />
                    <stop offset="1" stop-color="#a855f7" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <div>
              <h3 class="docs-title">Read the documentation</h3>
              <p class="docs-desc"
                >Comprehensive guides, API references, and tutorials to get you started in
                minutes.</p
              >
            </div>
          </div>
          <a href="javascript:void(0)" class="docs-btn">
            Explore docs
            <svg viewBox="0 0 20 20" fill="none">
              <path
                d="M4 10h12m0 0-4-4m4 4-4 4"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </a>
        </div>
      </div>
    </section>

    <section class="cta-section">
      <div class="container">
        <div class="cta-card">
          <div class="cta-bg">
            <div class="cta-orb o1"></div>
            <div class="cta-orb o2"></div>
          </div>
          <div class="cta-content">
            <h2 class="cta-title">Ready to improve your code quality?</h2>
            <p class="cta-desc"
              >Join thousands of developers who trust CodeGuard to keep their codebase clean and
              secure.</p
            >
            <div class="cta-actions">
              <router-link to="/codeguard/dashboard" class="btn-primary large">
                Get started free
                <svg viewBox="0 0 20 20" fill="none">
                  <path
                    d="M4 10h12m0 0-4-4m4 4-4 4"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </router-link>
              <a href="https://github.com/flechazoyao/codeguard" target="_blank" class="btn-ghost">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path
                    d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.27-1.68-1.27-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.75 1.18 1.75 1.18 1.02 1.75 2.68 1.24 3.33.95.1-.74.4-1.24.73-1.53-2.55-.29-5.23-1.28-5.23-5.69 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.47.11-3.06 0 0 .96-.31 3.15 1.18a10.9 10.9 0 0 1 5.74 0c2.19-1.49 3.15-1.18 3.15-1.18.62 1.59.23 2.77.11 3.06.73.81 1.18 1.84 1.18 3.1 0 4.42-2.69 5.4-5.25 5.68.41.35.78 1.05.78 2.12v3.14c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5z"
                  />
                </svg>
                View on GitHub
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <footer class="footer">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <div class="brand">
              <div class="brand-logo">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
              </div>
              <span class="brand-text">CodeGuard</span>
            </div>
            <p class="footer-tag">AI-powered code quality platform for modern development teams.</p>
          </div>
          <div class="footer-cols">
            <div class="fcol">
              <h4>Product</h4>
              <a href="javascript:void(0)" @click="scrollToSection('features')">Features</a>
              <a href="javascript:void(0)" @click="scrollToSection('comparison')">Comparison</a>
              <a href="javascript:void(0)" @click="scrollToSection('integrations')">Integrations</a>
              <a href="javascript:void(0)" @click="scrollToSection('docs')">Documentation</a>
            </div>
            <div class="fcol">
              <h4>Resources</h4>
              <a href="javascript:void(0)">API Reference</a>
              <a href="javascript:void(0)">Changelog</a>
              <a href="javascript:void(0)">Blog</a>
              <a href="javascript:void(0)">FAQ</a>
            </div>
            <div class="fcol">
              <h4>Company</h4>
              <a href="javascript:void(0)">About</a>
              <a href="javascript:void(0)">Careers</a>
              <a href="javascript:void(0)">Contact</a>
              <a href="javascript:void(0)">Privacy</a>
            </div>
          </div>
        </div>
        <div class="footer-bottom">
          <p>&copy; 2025 CodeGuard. All rights reserved.</p>
        </div>
      </div>
    </footer>

    <div class="mobile-menu" :class="{ open: isMobileMenuOpen }">
      <div class="mm-header">
        <div class="brand">
          <div class="brand-logo">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              <path d="m9 12 2 2 4-4" />
            </svg>
          </div>
          <span class="brand-text">CodeGuard</span>
        </div>
        <button class="mm-close" @click="toggleMobileMenu">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
          >
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>
      </div>
      <div class="mm-links">
        <a href="javascript:void(0)" class="mm-link" @click="scrollToSection('features')"
          >Features</a
        >
        <a href="javascript:void(0)" class="mm-link" @click="scrollToSection('comparison')"
          >Comparison</a
        >
        <a href="javascript:void(0)" class="mm-link" @click="scrollToSection('integrations')"
          >Integrations</a
        >
        <a href="javascript:void(0)" class="mm-link" @click="scrollToSection('docs')">Docs</a>
      </div>
      <router-link to="/codeguard/dashboard" class="mm-cta" @click="toggleMobileMenu">
        Try Demo
      </router-link>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { ref, onMounted, onUnmounted, h } from 'vue'

  const isScrolled = ref(false)
  const isMobileMenuOpen = ref(false)

  const codeLines = [
    {
      content: `<span class="k">import</span> { <span class="c">Injectable</span> } <span class="k">from</span> <span class="s">'@nestjs/common'</span>`
    },
    {
      content: `<span class="k">import</span> { <span class="c">PrismaService</span> } <span class="k">from</span> <span class="s">'./prisma.service'</span>`
    },
    { content: `` },
    { content: `<span class="d">@Injectable</span>()` },
    { content: `<span class="k">export class</span> <span class="c">UserService</span> {` },
    {
      content: `  <span class="k">constructor</span>(<span class="k">private</span> <span class="v">prisma</span>: <span class="c">PrismaService</span>) {}`
    },
    { content: `` },
    {
      content: `  <span class="k">async</span> <span class="f">getUser</span>(<span class="v">id</span>: <span class="t">string</span>) {`
    },
    { content: `    <span class="cm">// SQL Injection vulnerability</span>`, error: true },
    {
      content: `    <span class="k">const</span> <span class="v">sql</span> = <span class="s">\`SELECT * FROM users WHERE id = \${id}\`</span>`,
      error: true
    },
    {
      content: `    <span class="k">return await</span> <span class="k">this</span>.<span class="v">prisma</span>.<span class="f">\$queryRawUnsafe</span>(sql)`,
      error: true
    },
    { content: `  }` },
    { content: `}` }
  ]

  const features = [
    {
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`,
      title: 'Security Scanning',
      desc: 'Detect SQL injection, XSS, and other vulnerabilities in real-time with AI-powered analysis.',
      gradient: 'linear-gradient(135deg, #ef4444, #f97316)'
    },
    {
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>`,
      title: 'Performance Analysis',
      desc: 'Identify bottlenecks and optimize your code automatically with intelligent suggestions.',
      gradient: 'linear-gradient(135deg, #10b981, #06b6d4)'
    },
    {
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="M2 2l7.586 7.586"/><circle cx="11" cy="11" r="2"/></svg>`,
      title: 'Style Enforcement',
      desc: 'Enforce consistent coding style across your entire team with configurable rule sets.',
      gradient: 'linear-gradient(135deg, #6366f1, #8b5cf6)'
    },
    {
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>`,
      title: 'Dashboard Analytics',
      desc: 'Track code quality metrics and trends with beautiful, actionable visualizations.',
      gradient: 'linear-gradient(135deg, #f59e0b, #ef4444)'
    },
    {
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 17h2a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2z"/><path d="M17 17V9a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v8"/><path d="M7 17H5a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2z"/><path d="M7 17V9a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v8"/></svg>`,
      title: 'CI/CD Integration',
      desc: 'Seamlessly integrate with GitHub Actions, GitLab CI, Jenkins, and more.',
      gradient: 'linear-gradient(135deg, #06b6d4, #8b5cf6)'
    },
    {
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a10 10 0 1 0 10 10"/><path d="M12 6v6l4 2"/><path d="M21 15a6 6 0 0 0-6-6"/><path d="M21 11v4h-4"/></svg>`,
      title: 'AI-Powered Fixes',
      desc: 'Get intelligent suggestions and one-click auto-fixes for common code issues.',
      gradient: 'linear-gradient(135deg, #ec4899, #8b5cf6)'
    }
  ]

  const comparisonData = [
    { feature: 'AI-Powered Analysis', codeguard: true, eslint: false, sonarqube: false },
    { feature: 'Real-time Validation', codeguard: true, eslint: true, sonarqube: false },
    { feature: 'Security Scanning', codeguard: true, eslint: false, sonarqube: true },
    { feature: 'Performance Analysis', codeguard: true, eslint: false, sonarqube: true },
    { feature: 'Visual Rule Editor', codeguard: true, eslint: false, sonarqube: false },
    { feature: 'Auto-fix Suggestions', codeguard: true, eslint: true, sonarqube: false },
    { feature: 'Team Dashboard', codeguard: true, eslint: false, sonarqube: true },
    { feature: 'CI/CD Integration', codeguard: true, eslint: true, sonarqube: true },
    { feature: 'Multi-language Support', codeguard: true, eslint: false, sonarqube: true },
    { feature: 'Free Tier Available', codeguard: true, eslint: true, sonarqube: false }
  ]

  const integrations = [
    { icon: '🐙', name: 'GitHub' },
    { icon: '🖥️', name: 'GitLab' },
    { icon: '📦', name: 'Bitbucket' },
    { icon: '⚡', name: 'Vercel' },
    { icon: '☁️', name: 'AWS' },
    { icon: '☁️', name: 'Azure' },
    { icon: '🔧', name: 'Docker' },
    { icon: '🐳', name: 'Kubernetes' },
    { icon: '📊', name: 'Datadog' },
    { icon: '📈', name: 'New Relic' },
    { icon: '🔔', name: 'Slack' },
    { icon: '📧', name: 'Discord' }
  ]

  function toggleMobileMenu() {
    isMobileMenuOpen.value = !isMobileMenuOpen.value
  }

  function handleScroll() {
    isScrolled.value = window.scrollY > 20
  }

  function scrollToSection(id: string) {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
    if (isMobileMenuOpen.value) {
      isMobileMenuOpen.value = false
    }
  }

  onMounted(() => {
    window.addEventListener('scroll', handleScroll)
  })

  onUnmounted(() => {
    window.removeEventListener('scroll', handleScroll)
  })
</script>

<style lang="scss">
  :root {
    --cg-bg: #fafafa;
    --cg-bg-elevated: #ffffff;
    --cg-bg-subtle: #f5f5f7;
    --cg-fg: #0a0a0a;
    --cg-fg-secondary: #525252;
    --cg-fg-muted: #737373;
    --cg-border: #e5e5e5;
    --cg-border-light: #f0f0f0;
    --cg-primary: #6366f1;
    --cg-primary-hover: #4f46e5;
    --cg-primary-light: #eef2ff;
    --cg-success: #10b981;
    --cg-error: #ef4444;
    --cg-warning: #f59e0b;
    --cg-radius-sm: 8px;
    --cg-radius-md: 12px;
    --cg-radius-lg: 16px;
    --cg-radius-xl: 24px;
    --cg-shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.05);
    --cg-shadow-md: 0 4px 12px rgba(0, 0, 0, 0.06);
    --cg-shadow-lg: 0 20px 40px -12px rgba(0, 0, 0, 0.12);
    --cg-shadow-xl: 0 30px 60px -15px rgba(0, 0, 0, 0.15);
  }
</style>

<style lang="scss" scoped>
  .landing-page {
    min-height: 100vh;
    background: var(--cg-bg);
    color: var(--cg-fg);
    font-family:
      'Inter',
      -apple-system,
      BlinkMacSystemFont,
      'Segoe UI',
      Roboto,
      sans-serif;
    -webkit-font-smoothing: antialiased;
    overflow-x: hidden;
  }

  .container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 24px;
  }

  .gradient-text {
    background: linear-gradient(135deg, #6366f1 0%, #a855f7 50%, #ec4899 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  /* Navbar */
  .navbar {
    position: fixed;
    top: 16px;
    left: 50%;
    transform: translateX(-50%);
    width: calc(100% - 32px);
    max-width: 1200px;
    z-index: 100;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  }

  .nav-inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 20px;
    background: rgba(255, 255, 255, 0.8);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    border: 1px solid var(--cg-border-light);
    border-radius: var(--cg-radius-xl);
    box-shadow: var(--cg-shadow-sm);
    transition: all 0.3s ease;
  }

  .navbar.scrolled .nav-inner {
    background: rgba(255, 255, 255, 0.95);
    box-shadow: var(--cg-shadow-md);
  }

  .nav-left {
    display: flex;
    align-items: center;
    gap: 48px;
  }

  .brand {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .brand-logo {
    width: 32px;
    height: 32px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: linear-gradient(135deg, #6366f1, #a855f7);
    color: white;
    border-radius: 10px;
    padding: 6px;
  }

  .brand-logo svg {
    width: 100%;
    height: 100%;
  }

  .brand-text {
    font-size: 17px;
    font-weight: 700;
    color: var(--cg-fg);
    letter-spacing: -0.3px;
  }

  .nav-links {
    display: flex;
    align-items: center;
    gap: 28px;
  }

  .nav-link {
    font-size: 14px;
    font-weight: 500;
    color: var(--cg-fg-secondary);
    text-decoration: none;
    transition: color 0.2s ease;
  }

  .nav-link:hover {
    color: var(--cg-fg);
  }

  .nav-right {
    display: flex;
    align-items: center;
  }

  .nav-cta {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 10px 20px;
    background: var(--cg-fg);
    color: white;
    text-decoration: none;
    border-radius: var(--cg-radius-lg);
    font-size: 14px;
    font-weight: 600;
    transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
  }

  .nav-cta:hover {
    transform: translateY(-1px);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
  }

  .cta-arrow {
    width: 16px;
    height: 16px;
    transition: transform 0.2s ease;
  }

  .nav-cta:hover .cta-arrow {
    transform: translateX(3px);
  }

  .mobile-toggle {
    display: none;
    flex-direction: column;
    gap: 5px;
    background: none;
    border: none;
    cursor: pointer;
    padding: 4px;
  }

  .mobile-toggle span {
    width: 22px;
    height: 2px;
    background: var(--cg-fg);
    border-radius: 2px;
    transition: all 0.3s ease;
  }

  /* Hero */
  .hero {
    position: relative;
    padding: 140px 0 100px;
    overflow: hidden;
  }

  .hero-bg {
    position: absolute;
    inset: 0;
    pointer-events: none;
    z-index: 0;
  }

  .bg-orb {
    position: absolute;
    border-radius: 50%;
    filter: blur(80px);
    opacity: 0.4;
  }

  .orb-1 {
    width: 400px;
    height: 400px;
    background: radial-gradient(circle, rgba(99, 102, 241, 0.3), transparent 70%);
    top: -100px;
    right: -100px;
    animation: float1 8s ease-in-out infinite;
  }

  .orb-2 {
    width: 300px;
    height: 300px;
    background: radial-gradient(circle, rgba(168, 85, 247, 0.25), transparent 70%);
    bottom: -50px;
    left: -50px;
    animation: float2 10s ease-in-out infinite;
  }

  .orb-3 {
    width: 250px;
    height: 250px;
    background: radial-gradient(circle, rgba(236, 72, 153, 0.2), transparent 70%);
    top: 50%;
    left: 40%;
    animation: float3 12s ease-in-out infinite;
  }

  @keyframes float1 {
    0%,
    100% {
      transform: translate(0, 0);
    }
    50% {
      transform: translate(-30px, 20px);
    }
  }

  @keyframes float2 {
    0%,
    100% {
      transform: translate(0, 0);
    }
    50% {
      transform: translate(20px, -30px);
    }
  }

  @keyframes float3 {
    0%,
    100% {
      transform: translate(0, 0);
    }
    50% {
      transform: translate(-20px, 20px);
    }
  }

  .bg-grid {
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(rgba(0, 0, 0, 0.03) 1px, transparent 1px),
      linear-gradient(90deg, rgba(0, 0, 0, 0.03) 1px, transparent 1px);
    background-size: 48px 48px;
    mask-image: radial-gradient(ellipse at center, black 30%, transparent 70%);
    -webkit-mask-image: radial-gradient(ellipse at center, black 30%, transparent 70%);
  }

  .hero-container {
    position: relative;
    z-index: 1;
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 24px;
    display: grid;
    grid-template-columns: 1.1fr 1fr;
    gap: 80px;
    align-items: center;
  }

  .hero-content {
    animation: heroIn 0.8s cubic-bezier(0.16, 1, 0.3, 1);
  }

  @keyframes heroIn {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .hero-label {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 8px 16px;
    background: var(--cg-primary-light);
    border: 1px solid rgba(99, 102, 241, 0.2);
    border-radius: 100px;
    margin-bottom: 28px;
  }

  .label-dot {
    width: 6px;
    height: 6px;
    background: var(--cg-primary);
    border-radius: 50%;
    animation: pulse 2s ease-in-out infinite;
  }

  @keyframes pulse {
    0%,
    100% {
      opacity: 1;
    }
    50% {
      opacity: 0.4;
    }
  }

  .hero-label span:last-child {
    font-size: 13px;
    font-weight: 500;
    color: var(--cg-primary);
  }

  .hero-title {
    font-size: 56px;
    font-weight: 800;
    line-height: 1.05;
    letter-spacing: -2px;
    margin-bottom: 24px;
    color: var(--cg-fg);
  }

  .hero-desc {
    font-size: 18px;
    line-height: 1.7;
    color: var(--cg-fg-secondary);
    margin-bottom: 36px;
    max-width: 520px;
  }

  .hero-actions {
    display: flex;
    align-items: center;
    gap: 16px;
    margin-bottom: 48px;
  }

  .btn-primary {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 14px 28px;
    background: var(--cg-fg);
    color: white;
    text-decoration: none;
    border-radius: var(--cg-radius-lg);
    font-size: 15px;
    font-weight: 600;
    transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
    border: none;
    cursor: pointer;
  }

  .btn-primary:hover {
    transform: translateY(-2px);
    box-shadow: 0 12px 28px rgba(0, 0, 0, 0.18);
  }

  .btn-primary svg {
    width: 18px;
    height: 18px;
    transition: transform 0.2s ease;
  }

  .btn-primary:hover svg {
    transform: translateX(3px);
  }

  .btn-primary.large {
    padding: 18px 36px;
    font-size: 16px;
  }

  .btn-ghost {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    padding: 14px 24px;
    background: transparent;
    color: var(--cg-fg);
    text-decoration: none;
    border-radius: var(--cg-radius-lg);
    font-size: 15px;
    font-weight: 600;
    transition: all 0.25s ease;
    border: 1px solid var(--cg-border);
  }

  .btn-ghost:hover {
    background: var(--cg-bg-subtle);
    border-color: var(--cg-fg-muted);
  }

  .btn-ghost svg {
    width: 20px;
    height: 20px;
  }

  .hero-meta {
    display: flex;
    align-items: center;
    gap: 36px;
    padding: 20px 28px;
    background: var(--cg-bg-elevated);
    border: 1px solid var(--cg-border-light);
    border-radius: var(--cg-radius-xl);
    box-shadow: var(--cg-shadow-sm);
    width: fit-content;
  }

  .meta-item {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .meta-value {
    font-size: 24px;
    font-weight: 700;
    color: var(--cg-fg);
    font-family: 'SF Mono', 'Fira Code', monospace;
  }

  .meta-label {
    font-size: 12px;
    color: var(--cg-fg-muted);
  }

  .meta-divider {
    width: 1px;
    height: 36px;
    background: var(--cg-border);
  }

  /* Hero Visual */
  .hero-visual {
    position: relative;
    animation: heroVisualIn 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.1s both;
  }

  @keyframes heroVisualIn {
    from {
      opacity: 0;
      transform: translateY(30px) scale(0.97);
    }
    to {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }

  .demo-card {
    background: var(--cg-bg-elevated);
    border: 1px solid var(--cg-border);
    border-radius: var(--cg-radius-xl);
    overflow: hidden;
    box-shadow: var(--cg-shadow-xl);
    position: relative;
    z-index: 2;
  }

  .demo-header {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 14px 18px;
    background: var(--cg-bg-subtle);
    border-bottom: 1px solid var(--cg-border-light);
  }

  .demo-dots {
    display: flex;
    gap: 6px;
  }

  .demo-dots span {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: #d4d4d4;
  }

  .demo-dots span:first-child {
    background: #ff5f57;
  }
  .demo-dots span:nth-child(2) {
    background: #febc2e;
  }
  .demo-dots span:last-child {
    background: #28c840;
  }

  .demo-tab {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 4px 12px;
    background: var(--cg-bg-elevated);
    border: 1px solid var(--cg-border-light);
    border-radius: 8px;
    font-size: 12px;
    font-weight: 500;
    color: var(--cg-fg-secondary);
  }

  .demo-tab svg {
    width: 14px;
    height: 14px;
    color: var(--cg-warning);
  }

  .demo-lang {
    margin-left: auto;
    font-size: 11px;
    font-weight: 500;
    color: var(--cg-fg-muted);
    padding: 4px 10px;
    background: var(--cg-bg-elevated);
    border: 1px solid var(--cg-border-light);
    border-radius: 6px;
  }

  .demo-body {
    padding: 0;
    font-family: 'SF Mono', 'Fira Code', 'JetBrains Mono', monospace;
    font-size: 13px;
    line-height: 1.8;
  }

  .code-lines {
    padding: 20px 0;
  }

  .code-line {
    display: flex;
    align-items: flex-start;
    padding: 0 20px;
    transition: background 0.15s ease;
  }

  .code-line:hover {
    background: var(--cg-bg-subtle);
  }

  .code-line.line-error {
    background: rgba(239, 68, 68, 0.06);
    position: relative;
  }

  .code-line.line-error::before {
    content: '';
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    width: 3px;
    background: var(--cg-error);
  }

  .line-num {
    width: 32px;
    flex-shrink: 0;
    text-align: right;
    color: #a3a3a3;
    margin-right: 20px;
    user-select: none;
    font-size: 12px;
  }

  .line-code {
    flex: 1;
    color: #171717;
  }

  .line-code .k {
    color: #7c3aed;
  }
  .line-code .c {
    color: #0891b2;
  }
  .line-code .s {
    color: #059669;
  }
  .line-code .f {
    color: #2563eb;
  }
  .line-code .v {
    color: #d97706;
  }
  .line-code .t {
    color: #dc2626;
  }
  .line-code .d {
    color: #9333ea;
  }
  .line-code .cm {
    color: #737373;
    font-style: italic;
  }

  .demo-alert {
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 16px 20px;
    background: rgba(239, 68, 68, 0.06);
    border-top: 1px solid rgba(239, 68, 68, 0.15);
  }

  .alert-icon {
    width: 36px;
    height: 36px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: rgba(239, 68, 68, 0.12);
    color: var(--cg-error);
    border-radius: 10px;
    flex-shrink: 0;
  }

  .alert-icon svg {
    width: 20px;
    height: 20px;
  }

  .alert-content {
    flex: 1;
    min-width: 0;
  }

  .alert-title {
    font-size: 13px;
    font-weight: 600;
    color: var(--cg-error);
    margin-bottom: 2px;
  }

  .alert-desc {
    font-size: 12px;
    color: var(--cg-fg-secondary);
  }

  .alert-action {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 8px 14px;
    background: var(--cg-error);
    color: white;
    border-radius: 8px;
    font-size: 12px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s ease;
    flex-shrink: 0;
  }

  .alert-action:hover {
    background: #dc2626;
  }

  .alert-action svg {
    width: 14px;
    height: 14px;
  }

  .float-card {
    position: absolute;
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 14px 18px;
    background: var(--cg-bg-elevated);
    border: 1px solid var(--cg-border-light);
    border-radius: var(--cg-radius-lg);
    box-shadow: var(--cg-shadow-lg);
    z-index: 3;
  }

  .card-1 {
    top: -20px;
    right: -20px;
    animation: floatCard 6s ease-in-out infinite;
  }

  .card-2 {
    bottom: 40px;
    left: -30px;
    animation: floatCard 7s ease-in-out infinite 1s;
  }

  @keyframes floatCard {
    0%,
    100% {
      transform: translateY(0);
    }
    50% {
      transform: translateY(-10px);
    }
  }

  .fc-icon {
    width: 40px;
    height: 40px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 10px;
    flex-shrink: 0;
  }

  .fc-icon svg {
    width: 20px;
    height: 20px;
  }

  .fc-icon.success {
    background: rgba(16, 185, 129, 0.1);
    color: var(--cg-success);
  }

  .fc-icon.info {
    background: rgba(99, 102, 241, 0.1);
    color: var(--cg-primary);
  }

  .fc-value {
    font-size: 18px;
    font-weight: 700;
    color: var(--cg-fg);
    line-height: 1.2;
  }

  .fc-label {
    font-size: 12px;
    color: var(--cg-fg-muted);
  }

  /* Sections */
  .section-head {
    text-align: center;
    margin-bottom: 64px;
  }

  .section-tag {
    display: inline-block;
    padding: 6px 14px;
    background: var(--cg-primary-light);
    color: var(--cg-primary);
    border-radius: 100px;
    font-size: 13px;
    font-weight: 600;
    margin-bottom: 16px;
  }

  .section-title {
    font-size: 40px;
    font-weight: 700;
    letter-spacing: -1px;
    color: var(--cg-fg);
    margin-bottom: 16px;
  }

  .section-desc {
    font-size: 16px;
    color: var(--cg-fg-secondary);
    max-width: 560px;
    margin: 0 auto;
    line-height: 1.6;
  }

  /* Features */
  .features {
    padding: 100px 0;
    background: var(--cg-bg);
  }

  .features-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 24px;
  }

  .feature-card {
    padding: 32px;
    background: var(--cg-bg-elevated);
    border: 1px solid var(--cg-border-light);
    border-radius: var(--cg-radius-xl);
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  }

  .feature-card:hover {
    border-color: var(--cg-border);
    transform: translateY(-4px);
    box-shadow: var(--cg-shadow-lg);
  }

  .feature-icon {
    width: 48px;
    height: 48px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 12px;
    margin-bottom: 20px;
    color: white;
  }

  .feature-icon span {
    display: flex;
    width: 24px;
    height: 24px;
  }

  .feature-icon svg {
    width: 100%;
    height: 100%;
  }

  .feature-title {
    font-size: 18px;
    font-weight: 600;
    color: var(--cg-fg);
    margin-bottom: 10px;
  }

  .feature-desc {
    font-size: 14px;
    color: var(--cg-fg-secondary);
    line-height: 1.7;
  }

  /* Comparison */
  .comparison {
    padding: 100px 0;
    background: var(--cg-bg-subtle);
  }

  .compare-wrap {
    max-width: 900px;
    margin: 0 auto;
  }

  .compare-table {
    background: var(--cg-bg-elevated);
    border: 1px solid var(--cg-border-light);
    border-radius: var(--cg-radius-xl);
    overflow: hidden;
    box-shadow: var(--cg-shadow-sm);
  }

  .compare-row {
    display: grid;
    grid-template-columns: 1.5fr repeat(3, 1fr);
    border-bottom: 1px solid var(--cg-border-light);
    transition: background 0.15s ease;
  }

  .compare-row:last-child {
    border-bottom: none;
  }

  .compare-row:hover:not(.header) {
    background: var(--cg-bg-subtle);
  }

  .compare-row.header {
    background: var(--cg-bg-subtle);
    font-weight: 600;
    font-size: 14px;
    color: var(--cg-fg);
  }

  .compare-cell {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 18px 20px;
    color: var(--cg-fg-secondary);
    font-size: 14px;
  }

  .compare-cell.name {
    justify-content: flex-start;
    color: var(--cg-fg);
    font-weight: 500;
  }

  .compare-cell.ours {
    color: var(--cg-primary);
  }

  .our-badge {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-weight: 700;
    color: var(--cg-primary);
  }

  .our-badge::before {
    content: '';
    width: 8px;
    height: 8px;
    background: var(--cg-primary);
    border-radius: 50%;
  }

  .check {
    width: 24px;
    height: 24px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: rgba(16, 185, 129, 0.1);
    color: var(--cg-success);
    border-radius: 6px;
  }

  .check.ours {
    background: rgba(99, 102, 241, 0.1);
    color: var(--cg-primary);
  }

  .check svg {
    width: 14px;
    height: 14px;
  }

  .dash {
    color: var(--cg-fg-muted);
    font-size: 18px;
    font-weight: 300;
  }

  /* Integrations */
  .integrations {
    padding: 100px 0;
    background: var(--cg-bg);
  }

  .int-grid {
    display: grid;
    grid-template-columns: repeat(6, 1fr);
    gap: 16px;
  }

  .int-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
    padding: 24px 16px;
    background: var(--cg-bg-elevated);
    border: 1px solid var(--cg-border-light);
    border-radius: var(--cg-radius-lg);
    transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
    cursor: default;
  }

  .int-item:hover {
    border-color: var(--cg-border);
    transform: translateY(-3px);
    box-shadow: var(--cg-shadow-md);
  }

  .int-icon {
    font-size: 32px;
    line-height: 1;
    transition: transform 0.25s ease;
  }

  .int-item:hover .int-icon {
    transform: scale(1.1);
  }

  .int-name {
    font-size: 12px;
    font-weight: 500;
    color: var(--cg-fg-secondary);
  }

  /* Docs */
  .docs {
    padding: 80px 0;
    background: var(--cg-bg);
  }

  .docs-card {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 40px;
    padding: 40px 48px;
    background: linear-gradient(135deg, rgba(99, 102, 241, 0.06), rgba(168, 85, 247, 0.06));
    border: 1px solid rgba(99, 102, 241, 0.12);
    border-radius: var(--cg-radius-xl);
  }

  .docs-left {
    display: flex;
    align-items: center;
    gap: 24px;
    flex: 1;
  }

  .docs-icon {
    flex-shrink: 0;
  }

  .docs-icon svg {
    width: 56px;
    height: 56px;
  }

  .docs-title {
    font-size: 22px;
    font-weight: 700;
    color: var(--cg-fg);
    margin-bottom: 6px;
  }

  .docs-desc {
    font-size: 14px;
    color: var(--cg-fg-secondary);
    line-height: 1.6;
  }

  .docs-btn {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 14px 26px;
    background: var(--cg-primary);
    color: white;
    text-decoration: none;
    border-radius: var(--cg-radius-lg);
    font-size: 14px;
    font-weight: 600;
    transition: all 0.25s ease;
    flex-shrink: 0;
  }

  .docs-btn:hover {
    background: var(--cg-primary-hover);
    transform: translateY(-2px);
    box-shadow: 0 10px 24px rgba(99, 102, 241, 0.3);
  }

  .docs-btn svg {
    width: 16px;
    height: 16px;
    transition: transform 0.2s ease;
  }

  .docs-btn:hover svg {
    transform: translateX(3px);
  }

  /* CTA */
  .cta-section {
    padding: 80px 0 100px;
    background: var(--cg-bg);
  }

  .cta-card {
    position: relative;
    padding: 80px 40px;
    background: var(--cg-fg);
    border-radius: 32px;
    overflow: hidden;
  }

  .cta-bg {
    position: absolute;
    inset: 0;
    pointer-events: none;
  }

  .cta-orb {
    position: absolute;
    border-radius: 50%;
    filter: blur(60px);
    opacity: 0.3;
  }

  .cta-orb.o1 {
    width: 300px;
    height: 300px;
    background: #6366f1;
    top: -100px;
    right: 10%;
  }

  .cta-orb.o2 {
    width: 250px;
    height: 250px;
    background: #ec4899;
    bottom: -80px;
    left: 10%;
  }

  .cta-content {
    position: relative;
    z-index: 1;
    text-align: center;
  }

  .cta-title {
    font-size: 36px;
    font-weight: 700;
    color: white;
    letter-spacing: -0.5px;
    margin-bottom: 16px;
  }

  .cta-desc {
    font-size: 16px;
    color: rgba(255, 255, 255, 0.7);
    margin-bottom: 36px;
  }

  .cta-actions {
    display: flex;
    justify-content: center;
    gap: 16px;
  }

  .cta-section .btn-primary {
    background: white;
    color: var(--cg-fg);
  }

  .cta-section .btn-primary:hover {
    box-shadow: 0 12px 28px rgba(255, 255, 255, 0.25);
  }

  .cta-section .btn-ghost {
    color: white;
    border-color: rgba(255, 255, 255, 0.3);
  }

  .cta-section .btn-ghost:hover {
    background: rgba(255, 255, 255, 0.1);
    border-color: rgba(255, 255, 255, 0.5);
  }

  /* Footer */
  .footer {
    padding: 60px 0 32px;
    background: var(--cg-bg);
    border-top: 1px solid var(--cg-border-light);
  }

  .footer-grid {
    display: grid;
    grid-template-columns: 1fr 2fr;
    gap: 80px;
    margin-bottom: 48px;
  }

  .footer-brand .footer-tag {
    margin-top: 16px;
    font-size: 14px;
    color: var(--cg-fg-secondary);
    line-height: 1.6;
    max-width: 280px;
  }

  .footer-cols {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 32px;
  }

  .fcol h4 {
    font-size: 14px;
    font-weight: 600;
    color: var(--cg-fg);
    margin-bottom: 16px;
  }

  .fcol a {
    display: block;
    font-size: 14px;
    color: var(--cg-fg-secondary);
    text-decoration: none;
    margin-bottom: 10px;
    transition: color 0.15s ease;
  }

  .fcol a:hover {
    color: var(--cg-fg);
  }

  .footer-bottom {
    padding-top: 24px;
    border-top: 1px solid var(--cg-border-light);
    text-align: center;
  }

  .footer-bottom p {
    font-size: 13px;
    color: var(--cg-fg-muted);
  }

  /* Mobile Menu */
  .mobile-menu {
    position: fixed;
    inset: 0;
    background: var(--cg-bg-elevated);
    z-index: 200;
    display: flex;
    flex-direction: column;
    opacity: 0;
    visibility: hidden;
    transform: translateX(100%);
    transition: all 0.35s cubic-bezier(0.4, 0, 0.2, 1);
  }

  .mobile-menu.open {
    opacity: 1;
    visibility: visible;
    transform: translateX(0);
  }

  .mm-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 20px 24px;
    border-bottom: 1px solid var(--cg-border-light);
  }

  .mm-close {
    width: 40px;
    height: 40px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--cg-bg-subtle);
    border: 1px solid var(--cg-border-light);
    border-radius: 10px;
    cursor: pointer;
    color: var(--cg-fg);
    transition: all 0.2s ease;
  }

  .mm-close:hover {
    background: var(--cg-bg);
  }

  .mm-close svg {
    width: 20px;
    height: 20px;
  }

  .mm-links {
    flex: 1;
    display: flex;
    flex-direction: column;
    padding: 24px;
    gap: 4px;
  }

  .mm-link {
    padding: 16px 20px;
    font-size: 18px;
    font-weight: 600;
    color: var(--cg-fg);
    text-decoration: none;
    border-radius: var(--cg-radius-lg);
    transition: background 0.15s ease;
  }

  .mm-link:hover {
    background: var(--cg-bg-subtle);
  }

  .mm-cta {
    margin: 0 24px 32px;
    padding: 18px 32px;
    background: var(--cg-fg);
    color: white;
    text-decoration: none;
    border-radius: var(--cg-radius-lg);
    font-size: 16px;
    font-weight: 600;
    text-align: center;
  }

  /* Responsive */
  @media (max-width: 1024px) {
    .hero-container {
      grid-template-columns: 1fr;
      gap: 60px;
      text-align: center;
    }

    .hero-desc {
      margin-left: auto;
      margin-right: auto;
    }

    .hero-actions,
    .hero-meta {
      justify-content: center;
      margin-left: auto;
      margin-right: auto;
    }

    .hero-visual {
      max-width: 560px;
      margin: 0 auto;
    }

    .features-grid {
      grid-template-columns: repeat(2, 1fr);
    }

    .int-grid {
      grid-template-columns: repeat(4, 1fr);
    }

    .footer-grid {
      grid-template-columns: 1fr;
      gap: 40px;
    }
  }

  @media (max-width: 768px) {
    .nav-links,
    .nav-cta {
      display: none;
    }

    .mobile-toggle {
      display: flex;
    }

    .hero {
      padding: 120px 0 70px;
    }

    .hero-title {
      font-size: 40px;
      letter-spacing: -1px;
    }

    .hero-desc {
      font-size: 16px;
    }

    .hero-actions {
      flex-wrap: wrap;
      justify-content: center;
    }

    .hero-meta {
      flex-wrap: wrap;
      justify-content: center;
      gap: 20px;
      padding: 16px 20px;
    }

    .meta-divider {
      display: none;
    }

    .float-card {
      display: none;
    }

    .section-title {
      font-size: 30px;
    }

    .features-grid {
      grid-template-columns: 1fr;
    }

    .compare-row {
      grid-template-columns: 1.2fr repeat(3, 0.8fr);
    }

    .compare-cell {
      padding: 14px 12px;
      font-size: 13px;
    }

    .int-grid {
      grid-template-columns: repeat(3, 1fr);
    }

    .docs-card {
      flex-direction: column;
      text-align: center;
      padding: 32px 24px;
    }

    .docs-left {
      flex-direction: column;
      text-align: center;
    }

    .cta-card {
      padding: 56px 24px;
      border-radius: 24px;
    }

    .cta-title {
      font-size: 28px;
    }

    .cta-actions {
      flex-direction: column;
      align-items: center;
    }

    .cta-actions .btn-primary,
    .cta-actions .btn-ghost {
      width: 100%;
      justify-content: center;
    }

    .footer-cols {
      grid-template-columns: repeat(2, 1fr);
    }
  }

  @media (max-width: 480px) {
    .container {
      padding: 0 16px;
    }

    .hero-title {
      font-size: 34px;
    }

    .int-grid {
      grid-template-columns: repeat(2, 1fr);
    }

    .footer-cols {
      grid-template-columns: 1fr;
    }
  }
</style>
