// KIROVA.AI — Inventory Page

import { useState, useEffect } from 'react';
import { Package, AlertTriangle } from 'lucide-react';
import { Card, PageHeader, Badge, ProgressBar, Skeleton } from '../../components/ui';
import { forecastService } from '../../services/index';
import { analyticsService } from '../../services/analyticsService';
import '../dashboard.css';

export default function InventoryPage() {
  const [alerts, setAlerts] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      forecastService.getInventoryForecast(),
      analyticsService.getTopProducts(),
    ]).then(([alts, prods]) => {
      setAlerts(alts);
      setProducts(prods);
    }).finally(() => setLoading(false));
  }, []);

  return (
    <div className="page-enter">
      <PageHeader
        title="Inventory Intelligence"
        subtitle="Real-time stock monitoring with AI-powered reorder recommendations."
        actions={
          <div style={{ display: 'flex', gap: 8 }}>
            <Badge variant="danger">{alerts.filter(a => a.severity === 'critical').length} Critical</Badge>
            <Badge variant="warning">{alerts.filter(a => a.severity === 'warning').length} Warning</Badge>
          </div>
        }
      />

      {/* Stock Alert Cards */}
      <div style={{ marginBottom: 'var(--space-6)' }}>
        <h3 style={{ fontSize: 'var(--text-base)', fontWeight: 'var(--fw-semibold)', color: 'var(--text-primary)', marginBottom: 'var(--space-4)', display: 'flex', alignItems: 'center', gap: 8 }}>
          <AlertTriangle size={18} color="var(--color-warning)" />
          Stock Alerts
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
          {loading
            ? [1,2,3].map(i => <Skeleton key={i} height={72} style={{ borderRadius: 'var(--radius-lg)' }} />)
            : alerts.map(a => (
              <Card key={a.id} style={{ padding: 'var(--space-4)', display: 'flex', alignItems: 'center', gap: 'var(--space-5)' }}>
                <div style={{ width: 42, height: 42, borderRadius: 'var(--radius-md)', background: a.severity === 'critical' ? 'var(--color-danger-muted)' : 'var(--color-warning-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, color: a.severity === 'critical' ? 'var(--color-danger)' : 'var(--color-warning)' }}>
                  <Package size={18} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                    <span style={{ fontWeight: 'var(--fw-medium)', fontSize: 'var(--text-sm)', color: 'var(--text-primary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{a.product}</span>
                    <code style={{ fontSize: 10, color: 'var(--text-muted)', background: 'var(--bg-surface-2)', padding: '1px 5px', borderRadius: 3, flexShrink: 0 }}>{a.sku}</code>
                  </div>
                  <ProgressBar value={a.stock} max={a.threshold} />
                </div>
                <div style={{ textAlign: 'right', flexShrink: 0 }}>
                  <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 'var(--text-lg)', color: a.severity === 'critical' ? 'var(--color-danger)' : 'var(--color-warning)' }}>{a.stock}</div>
                  <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>units left</div>
                </div>
                <div style={{ textAlign: 'right', flexShrink: 0 }}>
                  <Badge variant={a.severity === 'critical' ? 'danger' : a.severity === 'warning' ? 'warning' : 'info'}>
                    {a.daysLeft}d left
                  </Badge>
                </div>
              </Card>
            ))
          }
        </div>
      </div>

      {/* All Products Table */}
      <Card>
        <h3 style={{ fontSize: 'var(--text-base)', fontWeight: 'var(--fw-semibold)', color: 'var(--text-primary)', marginBottom: 'var(--space-5)' }}>Inventory Status</h3>
        {loading ? <Skeleton type="chart" height={280} /> : (
          <div style={{ overflowX: 'auto' }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>SKU</th>
                  <th>Current Stock</th>
                  <th>Daily Velocity</th>
                  <th>Est. Days Left</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {products.map(p => {
                  const velocity = (p.sales / 30).toFixed(1);
                  const daysLeft = p.stock / (p.sales / 30);
                  const status = daysLeft < 5 ? 'critical' : daysLeft < 15 ? 'warning' : 'ok';
                  return (
                    <tr key={p.id}>
                      <td style={{ fontWeight: 'var(--fw-medium)' }}>{p.name}</td>
                      <td><code style={{ fontSize: 11, color: 'var(--text-muted)', background: 'var(--bg-surface-2)', padding: '2px 6px', borderRadius: 4 }}>{p.sku}</code></td>
                      <td className="num">{p.stock}</td>
                      <td className="num">{velocity}/day</td>
                      <td className="num">{Math.round(daysLeft)}d</td>
                      <td>
                        <Badge variant={status === 'critical' ? 'danger' : status === 'warning' ? 'warning' : 'success'}>
                          {status === 'critical' ? 'Critical' : status === 'warning' ? 'Low' : 'Healthy'}
                        </Badge>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}
