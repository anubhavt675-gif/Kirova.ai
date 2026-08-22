// KIROVA.AI — Customers Page

import { useState, useEffect } from 'react';
import { Card, PageHeader, Skeleton, Badge, GrowthBadge } from '../../components/ui';
import { DonutChart } from '../../components/charts';
import { analyticsService } from '../../services/analyticsService';
import '../dashboard.css';

export default function CustomersPage() {
  const [segments, setSegments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    analyticsService.getCustomerSegments().then(s => {
      setSegments(s);
    }).finally(() => setLoading(false));
  }, []);

  const total = segments.reduce((s, c) => s + c.count, 0);

  const KPI_DATA = [
    { label: 'Total Customers',   value: '12,450', growth: 5.2  },
    { label: 'New This Month',    value: '840',    growth: 12.1 },
    { label: 'Repeat Rate',       value: '41.9%',  growth: 9.4  },
    { label: 'At-Risk Customers', value: '680',    growth: -3.1 },
  ];

  return (
    <div className="page-enter">
      <PageHeader
        title="Customers"
        subtitle="Understand your customer base, segments, and retention metrics."
      />

      <div className="kpi-grid" style={{ marginBottom: 'var(--space-6)' }}>
        {KPI_DATA.map(k => (
          <Card key={k.label}>
            <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', marginBottom: 6 }}>{k.label}</div>
            <div style={{ fontSize: 'var(--text-2xl)', fontWeight: 700, fontFamily: 'var(--font-mono)', color: 'var(--text-primary)', marginBottom: 4 }}>{k.value}</div>
            <GrowthBadge value={k.growth} period="vs last month" />
          </Card>
        ))}
      </div>

      <div className="chart-row" style={{ marginBottom: 'var(--space-5)' }}>
        {/* Segments donut */}
        <Card style={{ flex: 1 }}>
          <h3 style={{ fontSize: 'var(--text-base)', fontWeight: 'var(--fw-semibold)', color: 'var(--text-primary)', marginBottom: 'var(--space-4)' }}>Customer Segments</h3>
          {loading ? <Skeleton type="chart" height={220} /> : <DonutChart data={segments} height={220} />}
          {!loading && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', marginTop: 'var(--space-4)' }}>
              {segments.map(s => (
                <div key={s.segment} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div style={{ width: 10, height: 10, borderRadius: 2, background: s.color }} />
                    <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>{s.segment}</span>
                  </div>
                  <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-sm)', color: 'var(--text-primary)' }}>{s.count.toLocaleString('en-IN')}</span>
                    <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', width: 40, textAlign: 'right' }}>{s.percentage.toFixed(1)}%</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>

        {/* Retention metrics */}
        <Card style={{ flex: 2 }}>
          <h3 style={{ fontSize: 'var(--text-base)', fontWeight: 'var(--fw-semibold)', color: 'var(--text-primary)', marginBottom: 'var(--space-5)' }}>Retention Overview</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
            {[
              { label: 'Day 1 Retention',  value: 78, prev: 71 },
              { label: 'Day 7 Retention',  value: 52, prev: 48 },
              { label: 'Day 30 Retention', value: 34, prev: 31 },
              { label: 'Day 90 Retention', value: 19, prev: 17 },
            ].map(r => (
              <div key={r.label}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                  <span style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>{r.label}</span>
                  <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-sm)', color: 'var(--text-primary)' }}>{r.value}%</span>
                    <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-success)' }}>+{r.value - r.prev}pp</span>
                  </div>
                </div>
                <div style={{ height: 8, background: 'var(--bg-surface-2)', borderRadius: 99, overflow: 'hidden' }}>
                  <div style={{ width: `${r.value}%`, height: '100%', background: 'linear-gradient(90deg, var(--brand-dark), var(--brand))', borderRadius: 99, transition: 'width 0.8s var(--ease-out)' }} />
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 'var(--space-6)', paddingTop: 'var(--space-6)', borderTop: '1px solid var(--border)' }}>
            <h4 style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--fw-semibold)', color: 'var(--text-primary)', marginBottom: 'var(--space-4)' }}>Lifecycle Metrics</h4>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-4)' }}>
              {[
                { label: 'Avg. LTV',         value: '₹12,840' },
                { label: 'Avg. Order Freq.', value: '2.4x / yr' },
                { label: 'Churn Rate',       value: '4.8% MoM' },
              ].map(m => (
                <div key={m.label} style={{ padding: 'var(--space-4)', background: 'var(--bg-surface-2)', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
                  <div style={{ fontSize: 'var(--text-base)', fontWeight: 700, fontFamily: 'var(--font-mono)', color: 'var(--text-primary)' }}>{m.value}</div>
                  <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', marginTop: 4 }}>{m.label}</div>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
