// KIROVA.AI — Dashboard Overview Page

import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  TrendingUp, TrendingDown, DollarSign, ShoppingCart,
  Users, BarChart3, Sparkles, ArrowRight, AlertTriangle,
  Activity,
} from 'lucide-react';
import { Card, Badge, Button, SkeletonCard, Skeleton, GrowthBadge, PageHeader } from '../../components/ui';
import { RevenueAreaChart, DonutChart } from '../../components/charts';
import { analyticsService } from '../../services/analyticsService';
import { insightsService } from '../../services/insightsService';
import { useAuth } from '../../store';
import { getGreeting, formatCurrency } from '../../utils';
import '../dashboard.css';

const KPI_ICONS = {
  revenue:   DollarSign,
  orders:    ShoppingCart,
  customers: Users,
  aov:       Activity,
};

export default function OverviewPage() {
  const { user } = useAuth();
  const [kpis, setKpis] = useState(null);
  const [revenue, setRevenue] = useState([]);
  const [segments, setSegments] = useState([]);
  const [insights, setInsights] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      analyticsService.getOverview(),
      analyticsService.getRevenueSeries('30d'),
      analyticsService.getCustomerSegments(),
      insightsService.getInsights(),
    ]).then(([overview, rev, segs, ins]) => {
      setKpis(overview.kpis);
      setRevenue(rev);
      setSegments(segs);
      setInsights(ins.slice(0, 3));
    }).finally(() => setLoading(false));
  }, []);

  const greeting = getGreeting();

  return (
    <div className="page-enter">
      {/* Header */}
      <PageHeader
        title={`${greeting}, ${user?.name || 'Anubhav'} 👋`}
        subtitle="Here's what's happening across your business."
        actions={
          <Button as={Link} to="/dashboard/analytics" variant="secondary" size="sm" icon={<BarChart3 size={14} />}>
            Full Analytics
          </Button>
        }
      />

      {/* KPI Cards */}
      <section className="kpi-grid" aria-label="Key performance indicators">
        {loading
          ? [1,2,3,4].map(i => <SkeletonCard key={i} />)
          : kpis && Object.entries(kpis).map(([key, kpi]) => {
              const Icon = KPI_ICONS[key];
              const dir  = kpi.growth > 0 ? 'up' : 'down';
              const TrendIcon = kpi.growth > 0 ? TrendingUp : TrendingDown;
              return (
                <Card key={key} hover>
                  <div className="kpi-card">
                    <div className="kpi-header">
                      <span className="kpi-label">{kpi.label}</span>
                      <div className="kpi-icon">
                        {Icon && <Icon size={18} />}
                      </div>
                    </div>
                    <div className="kpi-value">{kpi.formatted}</div>
                    <div className="kpi-footer">
                      <GrowthBadge value={kpi.growth} period={kpi.period} />
                    </div>
                  </div>
                </Card>
              );
            })
        }
      </section>

      {/* Main Charts Row */}
      <div className="chart-row" style={{ marginTop: 'var(--space-6)' }}>
        {/* Revenue Chart */}
        <Card style={{ flex: 2 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-5)' }}>
            <div>
              <h3 style={{ fontSize: 'var(--text-base)', fontWeight: 'var(--fw-semibold)', color: 'var(--text-primary)' }}>Revenue — Last 30 Days</h3>
              <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', marginTop: 2 }}>Daily revenue trend</p>
            </div>
            <Badge variant="success" dot>Live</Badge>
          </div>
          {loading
            ? <Skeleton type="chart" />
            : <RevenueAreaChart data={revenue} height={220} />
          }
        </Card>

        {/* Customer Segments */}
        <Card style={{ flex: 1 }}>
          <div style={{ marginBottom: 'var(--space-4)' }}>
            <h3 style={{ fontSize: 'var(--text-base)', fontWeight: 'var(--fw-semibold)', color: 'var(--text-primary)' }}>Customer Segments</h3>
            <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', marginTop: 2 }}>Distribution by status</p>
          </div>
          {loading
            ? <Skeleton type="chart" />
            : (
              <>
                <DonutChart data={segments} height={180} />
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 'var(--space-4)' }}>
                  {segments.map(s => (
                    <div key={s.segment} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <div style={{ width: 8, height: 8, borderRadius: '50%', background: s.color, flexShrink: 0 }} />
                        <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)' }}>{s.segment}</span>
                      </div>
                      <span style={{ fontSize: 'var(--text-xs)', fontFamily: 'var(--font-mono)', color: 'var(--text-primary)' }}>
                        {s.count.toLocaleString('en-IN')} <span style={{ color: 'var(--text-muted)' }}>({s.percentage.toFixed(1)}%)</span>
                      </span>
                    </div>
                  ))}
                </div>
              </>
            )
          }
        </Card>
      </div>

      {/* AI Insights Preview */}
      <div style={{ marginTop: 'var(--space-6)' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-4)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Sparkles size={18} color="var(--brand)" />
            <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 'var(--fw-semibold)', color: 'var(--text-primary)' }}>AI Insights</h3>
            <Badge variant="success">Live</Badge>
          </div>
          <Button as={Link} to="/dashboard/insights" variant="ghost" size="sm" iconRight={<ArrowRight size={14} />}>
            View all
          </Button>
        </div>

        <div className="insights-grid">
          {loading
            ? [1,2,3].map(i => <SkeletonCard key={i} />)
            : insights.map(insight => (
                <InsightMiniCard key={insight.id} insight={insight} />
              ))
          }
        </div>
      </div>
    </div>
  );
}

function InsightMiniCard({ insight }) {
  const severityMap = {
    success:  { badge: 'success',  label: 'Opportunity' },
    critical: { badge: 'danger',   label: 'Critical'    },
    warning:  { badge: 'warning',  label: 'Warning'     },
    info:     { badge: 'info',     label: 'Info'        },
  };
  const s = severityMap[insight.severity] || severityMap.info;
  return (
    <Card hover style={{ cursor: 'pointer' }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 8, marginBottom: 'var(--space-3)' }}>
        <Badge variant={s.badge}>{s.label}</Badge>
        <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', flexShrink: 0 }}>
          {insight.confidence}% confidence
        </span>
      </div>
      <h4 style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--fw-semibold)', color: 'var(--text-primary)', marginBottom: 6, lineHeight: 1.4 }}>
        {insight.title}
      </h4>
      <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 'var(--space-3)' }}>
        {insight.summary}
      </p>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <span style={{
          fontSize: 'var(--text-sm)',
          fontWeight: 'var(--fw-bold)',
          fontFamily: 'var(--font-mono)',
          color: insight.severity === 'critical' ? 'var(--color-danger)' : insight.severity === 'warning' ? 'var(--color-warning)' : 'var(--brand)',
        }}>
          {insight.metric}
        </span>
        <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>{insight.metricLabel}</span>
      </div>
    </Card>
  );
}
