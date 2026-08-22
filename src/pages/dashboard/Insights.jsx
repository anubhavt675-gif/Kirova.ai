// KIROVA.AI — AI Insights Page

import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, RefreshCw, ArrowRight, ChevronDown, ChevronUp } from 'lucide-react';
import { Card, Badge, Button, PageHeader, Skeleton } from '../../components/ui';
import { insightsService } from '../../services/insightsService';
import { timeAgo } from '../../utils';
import '../dashboard.css';

const SEVERITY_LABELS = {
  success:  { badge: 'success', label: 'Opportunity', border: 'var(--color-success)' },
  critical: { badge: 'danger',  label: 'Critical',    border: 'var(--color-danger)'  },
  warning:  { badge: 'warning', label: 'Warning',     border: 'var(--color-warning)' },
  info:     { badge: 'info',    label: 'Info',        border: 'var(--color-info)'    },
};

function InsightCard({ insight }) {
  const [expanded, setExpanded] = useState(false);
  const s = SEVERITY_LABELS[insight.severity] || SEVERITY_LABELS.info;

  return (
    <div
      className={`insight-card ${insight.severity}`}
      style={{ cursor: 'pointer' }}
      onClick={() => setExpanded(v => !v)}
      role="article"
      aria-expanded={expanded}
    >
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 'var(--space-4)', marginBottom: 'var(--space-4)' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--space-3)', flex: 1 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: 'var(--space-2)', flexWrap: 'wrap' }}>
              <Badge variant={s.badge}>{s.label}</Badge>
              <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>{timeAgo(insight.timestamp)}</span>
            </div>
            <h3 style={{ fontSize: 'var(--text-base)', fontWeight: 'var(--fw-semibold)', color: 'var(--text-primary)', lineHeight: 1.4 }}>
              {insight.title}
            </h3>
          </div>
        </div>
        <button
          style={{ color: 'var(--text-muted)', background: 'none', border: 'none', cursor: 'pointer', flexShrink: 0, padding: 4 }}
          aria-label={expanded ? 'Collapse' : 'Expand'}
        >
          {expanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </button>
      </div>

      {/* Summary */}
      <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', lineHeight: 'var(--lh-relaxed)', marginBottom: 'var(--space-4)' }}>
        {insight.summary}
      </p>

      {/* Metric highlight */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', marginBottom: 'var(--space-4)' }}>
        <span style={{ fontSize: 'var(--text-2xl)', fontWeight: 700, fontFamily: 'var(--font-mono)', color: s.border }}>
          {insight.metric}
        </span>
        <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>{insight.metricLabel}</span>
      </div>

      {/* Confidence */}
      <div className="confidence-bar">
        <span className="confidence-label">AI Confidence</span>
        <div className="confidence-track">
          <div className="confidence-fill" style={{ width: `${insight.confidence}%` }} />
        </div>
        <span className="confidence-value">{insight.confidence}%</span>
      </div>

      {/* Expanded details */}
      {expanded && (
        <div style={{ marginTop: 'var(--space-5)', paddingTop: 'var(--space-5)', borderTop: '1px solid var(--border)', display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
          <div>
            <h4 style={{ fontSize: 'var(--text-xs)', fontWeight: 'var(--fw-semibold)', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 'var(--space-2)' }}>Analysis</h4>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', lineHeight: 'var(--lh-relaxed)' }}>{insight.details}</p>
          </div>
          <div>
            <h4 style={{ fontSize: 'var(--text-xs)', fontWeight: 'var(--fw-semibold)', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 'var(--space-2)' }}>Recommended Actions</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
              {insight.actions.map((action, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', padding: '8px 12px', background: 'var(--bg-surface-2)', borderRadius: 'var(--radius-md)', fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>
                  <ArrowRight size={14} color="var(--brand)" style={{ flexShrink: 0 }} />
                  {action}
                </div>
              ))}
            </div>
          </div>
          <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
            <Button as={Link} to="/dashboard/analytics" variant="primary" size="sm" icon={<Sparkles size={14} />}>
              Analyze with KIROVA
            </Button>
            <Button as={Link} to="/dashboard/copilot" variant="secondary" size="sm">
              Ask Copilot
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function InsightsPage() {
  const [insights, setInsights] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const data = await insightsService.getInsights();
      setInsights(data);
    } finally {
      setLoading(false);
    }
  };

  const refresh = async () => {
    setRefreshing(true);
    await insightsService.triggerAnalysis();
    await load();
    setRefreshing(false);
  };

  useEffect(() => { load(); }, []);

  return (
    <div className="page-enter">
      <PageHeader
        title="AI Insights"
        subtitle="KIROVA automatically detects opportunities, risks, and anomalies in your data."
        actions={
          <Button
            variant="secondary"
            size="sm"
            loading={refreshing}
            onClick={refresh}
            icon={<RefreshCw size={14} />}
            id="refresh-insights-btn"
          >
            Refresh Analysis
          </Button>
        }
      />

      {/* Summary row */}
      {!loading && (
        <div style={{ display: 'flex', gap: 'var(--space-3)', marginBottom: 'var(--space-6)', flexWrap: 'wrap' }}>
          {['success','critical','warning','info'].map(sev => {
            const count = insights.filter(i => i.severity === sev).length;
            const s = SEVERITY_LABELS[sev];
            return count > 0 ? (
              <div key={sev} style={{
                display: 'flex', alignItems: 'center', gap: 8,
                padding: '6px 14px',
                background: 'var(--bg-surface)',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius-full)',
                fontSize: 'var(--text-sm)',
              }}>
                <Badge variant={s.badge}>{s.label}</Badge>
                <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--text-primary)' }}>{count}</span>
              </div>
            ) : null;
          })}
        </div>
      )}

      {/* Insights */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
        {loading
          ? [1,2,3,4].map(i => <Skeleton key={i} height={140} style={{ borderRadius: 'var(--radius-xl)' }} />)
          : insights.map(insight => (
              <InsightCard key={insight.id} insight={insight} />
            ))
        }
      </div>
    </div>
  );
}
