// KIROVA.AI — Landing Page

import { Link } from 'react-router-dom';
import {
  BarChart3, Sparkles, TrendingUp, Users, Package, FileText,
  ArrowRight, ChevronRight, Zap, Bell, Bot,
  Database, Globe, ShoppingBag, Building2,
} from 'lucide-react';
import { Button } from '../components/ui';
import { RevenueAreaChart } from '../components/charts';
import { revenueData } from '../data/demo';
import '../styles/landing.css';

// ─── Mini Animated Chart for Hero ────────────────────────────────────────────
function HeroChart() {
  const data = revenueData['30d'].slice(-14);
  return (
    <div style={{ height: 80, width: '100%' }}>
      <RevenueAreaChart data={data} height={80} />
    </div>
  );
}

// ─── Dashboard Preview Component ──────────────────────────────────────────────
function DashboardPreview() {
  return (
    <div className="dashboard-preview">
      {/* Mini topbar */}
      <div className="preview-topbar">
        <div className="preview-dots">
          <div className="preview-dot" style={{ background: '#EF4444' }} />
          <div className="preview-dot" style={{ background: '#F59E0B' }} />
          <div className="preview-dot" style={{ background: '#7EC845' }} />
        </div>
        <div style={{ flex: 1, height: 22, background: 'var(--bg-surface)', borderRadius: 4, marginLeft: 8 }} />
        <div style={{ width: 24, height: 24, borderRadius: '50%', background: 'var(--brand)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 700, color: 'white' }}>A</div>
      </div>

      {/* Body */}
      <div className="preview-body">
        {/* KPI Cards */}
        <div className="preview-kpis">
          {[
            { label: 'Revenue',    value: '₹24.8L', growth: '+12.4%' },
            { label: 'Orders',     value: '3,842',  growth: '+8.7%'  },
            { label: 'Customers',  value: '12.4K',  growth: '+5.2%'  },
            { label: 'Avg. Order', value: '₹2,184', growth: '+4.1%'  },
          ].map(kpi => (
            <div key={kpi.label} className="preview-kpi">
              <div className="preview-kpi-label">{kpi.label}</div>
              <div className="preview-kpi-value">{kpi.value}</div>
              <div className="preview-kpi-growth">{kpi.growth}</div>
            </div>
          ))}
        </div>

        {/* Chart */}
        <div className="preview-chart-box">
          <div className="preview-chart-header">
            <span className="preview-chart-title">Revenue — Last 14 days</span>
            <span className="preview-chart-badge">Live</span>
          </div>
          <HeroChart />
        </div>

        {/* AI Insight */}
        <div className="preview-insight">
          <div className="preview-insight-icon">✦</div>
          <div className="preview-insight-text">
            <strong>AI Insight:</strong> Electronics revenue up <strong>18.4%</strong>. Consider increasing inventory for top SKUs to capitalize on demand spike.
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Features Data ────────────────────────────────────────────────────────────
const FEATURES = [
  {
    icon: BarChart3,
    title: 'Business Analytics',
    desc: 'Deep-dive into revenue, orders, customers, and product performance with interactive charts and drill-down capabilities.',
  },
  {
    icon: Sparkles,
    title: 'AI Insights',
    desc: 'KIROVA automatically surfaces anomalies, opportunities, and risks from your data — before you even know to look.',
  },
  {
    icon: TrendingUp,
    title: 'AI Forecasting',
    desc: 'Predict next month\'s revenue, order volumes, and demand patterns with confidence intervals powered by ML.',
  },
  {
    icon: Users,
    title: 'Customer Analytics',
    desc: 'Segment customers, track lifetime value, identify at-risk accounts, and understand purchase patterns.',
  },
  {
    icon: Package,
    title: 'Inventory Intelligence',
    desc: 'Real-time stock monitoring with AI-powered reorder recommendations and demand-based inventory optimization.',
  },
  {
    icon: FileText,
    title: 'Automated Reports',
    desc: 'Daily, weekly, and monthly AI-generated executive summaries delivered directly to your inbox.',
  },
];

// ─── AI Flow Steps ────────────────────────────────────────────────────────────
const AI_FLOW = [
  { icon: Database,   label: 'Your Data',    sub: 'CSV, ERP, API, SQL', highlight: false },
  { icon: BarChart3,  label: 'Processing',   sub: 'Clean & structure',  highlight: false },
  { icon: Bot,        label: 'KIROVA AI',    sub: 'ML + analysis',      highlight: true  },
  { icon: Sparkles,   label: 'Insights',     sub: 'Anomalies & trends', highlight: false },
  { icon: ArrowRight, label: 'Decisions',    sub: 'Actionable results', highlight: false },
];

// ─── Automations ─────────────────────────────────────────────────────────────
const AUTOMATIONS = [
  { icon: Bell,    title: 'Smart Alerts',           desc: 'Instant notifications for revenue anomalies, stock-outs, and unusual patterns.' },
  { icon: FileText,title: 'Scheduled Reports',      desc: 'Auto-generate and deliver business reports on your schedule.' },
  { icon: Package, title: 'Inventory Warnings',     desc: 'Predictive alerts before products run out, timed to your reorder lead time.' },
  { icon: TrendingUp, title: 'Forecast Updates',   desc: 'Rolling forecasts updated automatically as new data flows in.' },
];

// ─── Trusted Business Types ───────────────────────────────────────────────────
const BUSINESS_TYPES = [
  { icon: '🛒', label: 'E-commerce'     },
  { icon: '🏪', label: 'Retail'         },
  { icon: '🏭', label: 'Manufacturing'  },
  { icon: '💻', label: 'SaaS'           },
  { icon: '🚚', label: 'Logistics'      },
  { icon: '💰', label: 'Finance'        },
  { icon: '🚀', label: 'Startups'       },
  { icon: '🏥', label: 'Healthcare'     },
];

// ─── Landing Page ─────────────────────────────────────────────────────────────
export default function LandingPage() {
  return (
    <div className="landing">
      {/* Navigation */}
      <header className="landing-nav" role="banner">
        <Link to="/" className="nav-logo">
          <div className="nav-logo-mark">K</div>
          KIROVA<span>.AI</span>
        </Link>
        <nav className="nav-links" aria-label="Site navigation">
          <a href="#features" className="nav-link">Features</a>
          <a href="#intelligence" className="nav-link">AI Engine</a>
          <a href="#copilot" className="nav-link">Copilot</a>
          <a href="#automation" className="nav-link">Automation</a>
        </nav>
        <div className="nav-actions">
          <Button as={Link} to="/login" variant="ghost" size="sm">Sign in</Button>
          <Button as={Link} to="/signup" variant="primary" size="sm">Start Free</Button>
        </div>
      </header>

      {/* Hero */}
      <section className="hero" id="hero" aria-labelledby="hero-title">
        <div className="hero-bg">
          <div className="hero-glow-1" />
          <div className="hero-glow-2" />
          <div className="hero-grid" />
        </div>
        <div className="hero-inner">
          <div className="hero-content">
            <div className="hero-tag">
              <div className="hero-tag-dot" />
              AI Business Intelligence
            </div>
            <h1 className="hero-title" id="hero-title">
              Turn Your Business<br />
              Data Into <span className="accent">Decisions.</span>
            </h1>
            <p className="hero-subtitle">
              KIROVA.AI transforms your business data into actionable insights,
              forecasts, and intelligent recommendations — automatically.
            </p>
            <div className="hero-actions">
              <Button as={Link} to="/signup" variant="primary" size="lg" id="hero-cta-primary">
                Start Analyzing
                <ArrowRight size={16} />
              </Button>
              <Button as="a" href="#intelligence" variant="secondary" size="lg" id="hero-cta-secondary">
                See How It Works
              </Button>
            </div>
            <div className="hero-social-proof">
              <div className="hero-avatars">
                {['A', 'R', 'S', 'M'].map((l, i) => (
                  <div key={i} className="hero-avatar">{l}</div>
                ))}
              </div>
              <p className="hero-proof-text">
                <strong>500+ businesses</strong> already using KIROVA.AI
              </p>
            </div>
          </div>
          <div className="hero-preview">
            <DashboardPreview />
          </div>
        </div>
      </section>

      {/* Trusted By */}
      <section className="trusted-section" aria-label="Trusted by business types">
        <div className="trusted-label">Built for every business type</div>
        <div className="trusted-pills">
          {BUSINESS_TYPES.map(b => (
            <div key={b.label} className="trusted-pill">
              <span>{b.icon}</span>
              <span>{b.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="section" id="features" aria-labelledby="features-title">
        <div className="section-inner">
          <div className="section-tag">
            <Sparkles size={14} />
            What KIROVA.AI Does
          </div>
          <h2 className="section-title" id="features-title">
            Every tool your business<br />intelligence needs.
          </h2>
          <p className="section-subtitle">
            From raw data to executive decisions — KIROVA.AI handles the entire analytics pipeline so you can focus on running your business.
          </p>
          <div className="features-grid">
            {FEATURES.map(f => (
              <div key={f.title} className="feature-card">
                <div className="feature-icon">
                  <f.icon size={22} />
                </div>
                <h3 className="feature-title">{f.title}</h3>
                <p className="feature-desc">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Intelligence Flow */}
      <section className="section" id="intelligence" style={{ background: 'var(--bg-surface)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }} aria-labelledby="ai-flow-title">
        <div className="section-inner">
          <div className="section-tag">
            <Bot size={14} />
            AI Intelligence
          </div>
          <h2 className="section-title" id="ai-flow-title">How KIROVA AI understands<br />your business.</h2>
          <p className="section-subtitle">Five stages from raw data to business recommendations, all automated.</p>
          <div className="ai-flow">
            {AI_FLOW.map((step, i) => (
              <div key={step.label} className={`ai-flow-step ${step.highlight ? 'highlight' : ''}`} style={{ position: 'relative' }}>
                <div className="ai-flow-icon">
                  <step.icon size={22} />
                </div>
                <div className="ai-flow-label">{step.label}</div>
                <div className="ai-flow-sub">{step.sub}</div>
                {i < AI_FLOW.length - 1 && (
                  <div className="ai-flow-arrow">
                    <ChevronRight size={14} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Copilot Demo */}
      <section className="section" id="copilot" aria-labelledby="copilot-title">
        <div className="section-inner" style={{ textAlign: 'center' }}>
          <div className="section-tag" style={{ justifyContent: 'center' }}>
            <Bot size={14} />
            AI Copilot
          </div>
          <h2 className="section-title" id="copilot-title">Ask questions in plain English.<br />Get data-driven answers.</h2>
          <p className="section-subtitle" style={{ margin: '0 auto var(--space-4)' }}>
            KIROVA Copilot acts as your AI business analyst — responding with metrics, charts, root causes, and recommended actions.
          </p>
          <div className="copilot-demo">
            <div className="copilot-header">
              <div className="copilot-avatar">K</div>
              <div>
                <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)', color: 'var(--text-primary)' }}>KIROVA Copilot</div>
                <div style={{ fontSize: 'var(--text-xs)', color: 'var(--brand)' }}>● Online</div>
              </div>
            </div>
            <div className="copilot-body">
              <div className="chat-bubble user">
                "Why did our revenue decrease this month?"
              </div>
              <div className="chat-bubble ai">
                <p style={{ marginBottom: 12 }}>
                  I analyzed your revenue data. While overall revenue is up <strong>12.4%</strong>,
                  there was a 3-day dip (Tue–Thu). This was caused by:
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 14 }}>
                  {[
                    '⚠️ Warehouse delay affecting 142 orders',
                    '⚠️ Payment gateway timeout (3.2hr window)',
                    '⚠️ Sports category had zero stock on 3 SKUs',
                  ].map(c => (
                    <div key={c} style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: 6, padding: '6px 10px' }}>
                      {c}
                    </div>
                  ))}
                </div>
                <div className="chat-metrics">
                  {[
                    { val: '₹42K', label: 'Tue Revenue' },
                    { val: '₹38K', label: 'Wed Revenue' },
                    { val: '₹51K', label: 'Thu Recovery' },
                  ].map(m => (
                    <div key={m.label} className="chat-metric">
                      <div className="chat-metric-val">{m.val}</div>
                      <div className="chat-metric-label">{m.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Automation */}
      <section className="section" id="automation" style={{ background: 'var(--bg-surface)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }} aria-labelledby="automation-title">
        <div className="section-inner">
          <div className="automation-grid">
            <div>
              <div className="section-tag">
                <Zap size={14} />
                Automation
              </div>
              <h2 className="section-title" id="automation-title">
                Your business,<br />on autopilot.
              </h2>
              <p className="section-subtitle" style={{ marginBottom: 'var(--space-8)' }}>
                Set up intelligent automations once and let KIROVA monitor, alert, and report while you focus on decisions.
              </p>
              <Button as={Link} to="/signup" variant="primary" size="md">
                Start Automating
                <ArrowRight size={16} />
              </Button>
            </div>
            <div className="automation-list">
              {AUTOMATIONS.map(a => (
                <div key={a.title} className="automation-item">
                  <div className="automation-item-icon">
                    <a.icon size={18} />
                  </div>
                  <div className="automation-item-content">
                    <h4>{a.title}</h4>
                    <p>{a.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section" aria-labelledby="cta-title">
        <div className="cta-glow" />
        <h2 className="cta-title" id="cta-title">
          Give Your Data A Brain.
        </h2>
        <p className="cta-subtitle">
          Join hundreds of businesses using KIROVA.AI to make faster, smarter decisions.
        </p>
        <div className="cta-actions">
          <Button as={Link} to="/signup" variant="primary" size="xl" id="cta-signup-btn">
            Start With KIROVA.AI
            <ArrowRight size={18} />
          </Button>
          <Button as={Link} to="/login" variant="brand-outline" size="xl">
            Sign In
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer" role="contentinfo">
        <div className="footer-inner">
          <div className="footer-grid">
            <div className="footer-brand">
              <Link to="/" className="nav-logo" style={{ justifyContent: 'flex-start', gap: 10 }}>
                <div className="nav-logo-mark">K</div>
                <span style={{ fontSize: 'var(--text-lg)', fontWeight: 700 }}>KIROVA<span style={{ color: 'var(--brand)' }}>.AI</span></span>
              </Link>
              <p>AI-powered business intelligence for teams that make data-driven decisions.</p>
            </div>
            {[
              { title: 'Product',    links: ['Analytics', 'AI Insights', 'Forecasting', 'Copilot', 'Automations'] },
              { title: 'Solutions',  links: ['E-commerce', 'Retail', 'Manufacturing', 'SaaS', 'Logistics'] },
              { title: 'Resources',  links: ['Documentation', 'API Reference', 'Changelog', 'Status', 'Blog'] },
              { title: 'Company',    links: ['About', 'Careers', 'Press', 'Contact', 'Privacy'] },
            ].map(col => (
              <div key={col.title}>
                <div className="footer-col-title">{col.title}</div>
                <div className="footer-links">
                  {col.links.map(link => (
                    <a key={link} href="#" className="footer-link">{link}</a>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="footer-bottom">
            <span>© 2026 KIROVA.AI. All rights reserved.</span>
            <div className="footer-bottom-links">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
              <a href="#">Contact</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
