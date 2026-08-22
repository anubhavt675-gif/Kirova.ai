// KIROVA.AI — Analytics Page

import { useState, useEffect } from 'react';
import { Card, PageHeader, Tabs, Skeleton, Badge } from '../../components/ui';
import { RevenueAreaChart, RevenueBarChart, DonutChart } from '../../components/charts';
import { analyticsService } from '../../services/analyticsService';
import '../dashboard.css';

const PERIODS = [
  { value: '7d',  label: '7 Days'   },
  { value: '30d', label: '30 Days'  },
  { value: '90d', label: '90 Days'  },
  { value: '1y',  label: '1 Year'   },
];

const FUNNEL_STEPS = [
  { label: 'Sessions',      key: 'sessions'      },
  { label: 'Product Views', key: 'productViews'  },
  { label: 'Add to Cart',   key: 'addToCart'     },
  { label: 'Checkout',      key: 'checkout'      },
  { label: 'Purchased',     key: 'purchased'     },
];

export default function AnalyticsPage() {
  const [period, setPeriod] = useState('30d');
  const [revenue, setRevenue] = useState([]);
  const [categories, setCategories] = useState([]);
  const [regions, setRegions] = useState([]);
  const [conversion, setConversion] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    Promise.all([
      analyticsService.getRevenueSeries(period),
      analyticsService.getSalesByCategory(),
      analyticsService.getSalesByRegion(),
      analyticsService.getConversionData(period),
    ]).then(([rev, cats, regs, conv]) => {
      setRevenue(rev);
      setCategories(cats);
      setRegions(regs);
      setConversion(conv);
    }).finally(() => setLoading(false));
  }, [period]);

  const maxConv = conversion?.sessions || 1;

  return (
    <div className="page-enter">
      <PageHeader
        title="Analytics"
        subtitle="Deep-dive into your business metrics and performance."
        actions={
          <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
            {PERIODS.map(p => (
              <button
                key={p.value}
                onClick={() => setPeriod(p.value)}
                style={{
                  padding: '0.4rem 0.875rem',
                  borderRadius: 'var(--radius-md)',
                  fontSize: 'var(--text-xs)',
                  fontWeight: 'var(--fw-medium)',
                  border: '1px solid',
                  cursor: 'pointer',
                  transition: 'all var(--duration-fast)',
                  borderColor: period === p.value ? 'var(--brand)' : 'var(--border)',
                  background: period === p.value ? 'var(--brand-muted)' : 'var(--bg-surface-2)',
                  color: period === p.value ? 'var(--brand)' : 'var(--text-secondary)',
                }}
              >{p.label}</button>
            ))}
          </div>
        }
      />

      {/* Revenue Chart */}
      <Card style={{ marginBottom: 'var(--space-5)' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-5)' }}>
          <div>
            <h3 style={{ fontSize: 'var(--text-base)', fontWeight: 'var(--fw-semibold)', color: 'var(--text-primary)' }}>Revenue Over Time</h3>
            <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', marginTop: 2 }}>Daily revenue — {PERIODS.find(p => p.value === period)?.label}</p>
          </div>
          <Badge variant="success" dot>Updated</Badge>
        </div>
        {loading ? <Skeleton type="chart" height={280} /> : <RevenueAreaChart data={revenue} height={280} />}
      </Card>

      {/* Category + Region */}
      <div className="chart-row" style={{ marginBottom: 'var(--space-5)' }}>
        <Card style={{ flex: 1 }}>
          <h3 style={{ fontSize: 'var(--text-base)', fontWeight: 'var(--fw-semibold)', color: 'var(--text-primary)', marginBottom: 'var(--space-5)' }}>Sales by Category</h3>
          {loading ? <Skeleton type="chart" height={250} /> : <RevenueBarChart data={categories} dataKey="revenue" nameKey="category" height={250} />}
        </Card>
        <Card style={{ flex: 1 }}>
          <h3 style={{ fontSize: 'var(--text-base)', fontWeight: 'var(--fw-semibold)', color: 'var(--text-primary)', marginBottom: 'var(--space-5)' }}>Sales by Region</h3>
          {loading ? <Skeleton type="chart" height={250} /> : (
            <>
              <table className="data-table" style={{ marginTop: 0 }}>
                <thead>
                  <tr>
                    <th>Region</th>
                    <th>Revenue</th>
                    <th>Share</th>
                  </tr>
                </thead>
                <tbody>
                  {regions.map(r => (
                    <tr key={r.region}>
                      <td>{r.region}</td>
                      <td className="num">₹{(r.revenue / 100000).toFixed(1)}L</td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <div style={{ flex: 1, height: 6, background: 'var(--bg-surface-2)', borderRadius: 99, overflow: 'hidden' }}>
                            <div style={{ width: `${r.share}%`, height: '100%', background: 'var(--brand)', borderRadius: 99 }} />
                          </div>
                          <span className="num" style={{ fontSize: 'var(--text-xs)', width: 36, textAlign: 'right' }}>{r.share}%</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          )}
        </Card>
      </div>

      {/* Conversion Funnel */}
      <Card>
        <h3 style={{ fontSize: 'var(--text-base)', fontWeight: 'var(--fw-semibold)', color: 'var(--text-primary)', marginBottom: 'var(--space-6)' }}>Conversion Funnel</h3>
        {loading || !conversion ? <Skeleton type="chart" height={160} /> : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
            {FUNNEL_STEPS.map((step, i) => {
              const value = conversion[step.key] || 0;
              const pct = (value / maxConv) * 100;
              const cr = i > 0 ? ((value / (conversion[FUNNEL_STEPS[i-1].key] || 1)) * 100).toFixed(1) : 100;
              return (
                <div key={step.key} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)' }}>
                  <span style={{ width: 110, fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', flexShrink: 0 }}>{step.label}</span>
                  <div style={{ flex: 1, height: 28, background: 'var(--bg-surface-2)', borderRadius: 6, overflow: 'hidden', position: 'relative' }}>
                    <div style={{
                      width: `${pct}%`,
                      height: '100%',
                      background: `rgba(126,200,69,${0.9 - i * 0.14})`,
                      borderRadius: 6,
                      transition: 'width 0.8s var(--ease-out)',
                    }} />
                  </div>
                  <span style={{ width: 60, fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--text-primary)', flexShrink: 0 }}>
                    {value.toLocaleString('en-IN')}
                  </span>
                  {i > 0 && <span style={{ width: 48, fontSize: 'var(--text-xs)', color: 'var(--text-muted)', flexShrink: 0 }}>{cr}%</span>}
                </div>
              );
            })}
          </div>
        )}
      </Card>
    </div>
  );
}
