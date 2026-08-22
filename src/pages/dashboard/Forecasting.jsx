// KIROVA.AI — Forecasting Page

import { useState, useEffect } from 'react';
import { Card, PageHeader, Skeleton, Badge } from '../../components/ui';
import { ForecastChart } from '../../components/charts';
import { forecastService } from '../../services/index';
import '../dashboard.css';

const FORECAST_SUMMARY = [
  { label: 'Expected Revenue',   value: '₹28.5L', change: '+14.9%', positive: true  },
  { label: 'Expected Orders',    value: '~4,400', change: '+14.5%', positive: true  },
  { label: 'Confidence Level',   value: '82%',    change: null,     positive: null  },
  { label: 'Inventory Risk',     value: '4 SKUs', change: 'High',   positive: false },
];

export default function ForecastingPage() {
  const [revData, setRevData] = useState([]);
  const [ordData, setOrdData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      forecastService.getRevenueForecast(),
      forecastService.getOrderForecast(),
    ]).then(([rev, ord]) => {
      setRevData(rev);
      setOrdData(ord);
    }).finally(() => setLoading(false));
  }, []);

  return (
    <div className="page-enter">
      <PageHeader
        title="Business Forecast"
        subtitle="AI-powered predictions for revenue, orders, customers, and inventory."
        actions={<Badge variant="info">Next 30 days</Badge>}
      />

      {/* Forecast Summary Cards */}
      <div className="kpi-grid" style={{ marginBottom: 'var(--space-6)' }}>
        {FORECAST_SUMMARY.map(s => (
          <Card key={s.label}>
            <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', marginBottom: 6 }}>{s.label}</div>
            <div style={{ fontSize: 'var(--text-2xl)', fontWeight: 700, fontFamily: 'var(--font-mono)', color: 'var(--text-primary)', marginBottom: 4 }}>{s.value}</div>
            {s.change && (
              <div style={{ fontSize: 'var(--text-xs)', fontWeight: 600, color: s.positive === null ? 'var(--text-muted)' : s.positive ? 'var(--color-success)' : 'var(--color-warning)' }}>
                {s.change}
              </div>
            )}
          </Card>
        ))}
      </div>

      {/* Revenue Forecast */}
      <Card style={{ marginBottom: 'var(--space-5)' }}>
        <div style={{ marginBottom: 'var(--space-5)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <h3 style={{ fontSize: 'var(--text-base)', fontWeight: 'var(--fw-semibold)', color: 'var(--text-primary)' }}>Revenue Forecast</h3>
            <div style={{ display: 'flex', gap: 'var(--space-4)', alignItems: 'center', fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <div style={{ width: 24, height: 2, background: 'var(--brand)' }} /> Actual
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <div style={{ width: 24, height: 2, background: 'var(--brand)', borderTop: '2px dashed var(--brand)' }} /> Forecast
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <div style={{ width: 24, height: 8, background: 'var(--brand-muted)', borderRadius: 2 }} /> Confidence band
              </div>
            </div>
          </div>
          <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', marginTop: 4 }}>60 days historical + 30 day forecast · 82% confidence</p>
        </div>
        {loading ? <Skeleton type="chart" height={300} /> : <ForecastChart data={revData} height={300} />}
      </Card>

      {/* Order Forecast */}
      <Card style={{ marginBottom: 'var(--space-5)' }}>
        <div style={{ marginBottom: 'var(--space-5)' }}>
          <h3 style={{ fontSize: 'var(--text-base)', fontWeight: 'var(--fw-semibold)', color: 'var(--text-primary)' }}>Order Volume Forecast</h3>
          <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', marginTop: 4 }}>Daily orders — historical and projected</p>
        </div>
        {loading ? <Skeleton type="chart" height={240} /> : <ForecastChart data={ordData} height={240} />}
      </Card>

      {/* Forecast assumptions */}
      <Card>
        <h3 style={{ fontSize: 'var(--text-base)', fontWeight: 'var(--fw-semibold)', marginBottom: 'var(--space-5)', color: 'var(--text-primary)' }}>Forecast Assumptions</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 'var(--space-4)' }}>
          {[
            { label: 'Model Type',         value: 'Time Series + ML Ensemble' },
            { label: 'Training Data',       value: '90 days historical'         },
            { label: 'Update Frequency',    value: 'Daily (auto)'               },
            { label: 'Seasonality Factor',  value: 'Adjusted for festive season' },
            { label: 'Confidence Interval', value: '±12% (80th percentile)'     },
            { label: 'Key Risk Factor',     value: '4 product stock-outs pending' },
          ].map(item => (
            <div key={item.label} style={{ display: 'flex', flexDirection: 'column', gap: 4, padding: 'var(--space-4)', background: 'var(--bg-surface-2)', borderRadius: 'var(--radius-md)' }}>
              <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>{item.label}</span>
              <span style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--fw-medium)', color: 'var(--text-primary)' }}>{item.value}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
