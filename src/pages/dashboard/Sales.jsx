// KIROVA.AI — Sales Page

import { useState, useEffect } from 'react';
import { Card, PageHeader, Badge, GrowthBadge, Skeleton } from '../../components/ui';
import { RevenueBarChart } from '../../components/charts';
import { analyticsService } from '../../services/analyticsService';
import '../dashboard.css';

export default function SalesPage() {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      analyticsService.getSalesByCategory(),
      analyticsService.getTopProducts(),
    ]).then(([cats, prods]) => {
      setCategories(cats);
      setProducts(prods);
    }).finally(() => setLoading(false));
  }, []);

  return (
    <div className="page-enter">
      <PageHeader
        title="Sales"
        subtitle="Sales performance by product, category, and channel."
      />

      <div className="kpi-grid" style={{ marginBottom: 'var(--space-6)' }}>
        {[
          { label: 'Total Sales',      value: '₹24.8L', growth: 12.4 },
          { label: 'Units Sold',       value: '3,842',  growth: 8.7  },
          { label: 'Avg. Order Value', value: '₹2,184', growth: 4.1  },
          { label: 'Return Rate',      value: '2.4%',   growth: -0.8 },
        ].map(k => (
          <Card key={k.label}>
            <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', marginBottom: 6 }}>{k.label}</div>
            <div style={{ fontSize: 'var(--text-2xl)', fontWeight: 700, fontFamily: 'var(--font-mono)', color: 'var(--text-primary)', marginBottom: 4 }}>{k.value}</div>
            <GrowthBadge value={k.growth} />
          </Card>
        ))}
      </div>

      {/* Category Chart */}
      <Card style={{ marginBottom: 'var(--space-5)' }}>
        <h3 style={{ fontSize: 'var(--text-base)', fontWeight: 'var(--fw-semibold)', color: 'var(--text-primary)', marginBottom: 'var(--space-5)' }}>Revenue by Category</h3>
        {loading ? <Skeleton type="chart" height={250} /> : <RevenueBarChart data={categories} dataKey="revenue" nameKey="category" height={250} />}
      </Card>

      {/* Top Products Table */}
      <Card>
        <h3 style={{ fontSize: 'var(--text-base)', fontWeight: 'var(--fw-semibold)', color: 'var(--text-primary)', marginBottom: 'var(--space-5)' }}>Top Products</h3>
        {loading ? <Skeleton type="chart" height={240} /> : (
          <div style={{ overflowX: 'auto' }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>SKU</th>
                  <th>Units Sold</th>
                  <th>Revenue</th>
                  <th>Stock</th>
                  <th>Growth</th>
                </tr>
              </thead>
              <tbody>
                {products.map(p => (
                  <tr key={p.id}>
                    <td style={{ fontWeight: 'var(--fw-medium)' }}>{p.name}</td>
                    <td><code style={{ fontSize: 11, color: 'var(--text-muted)', background: 'var(--bg-surface-2)', padding: '2px 6px', borderRadius: 4 }}>{p.sku}</code></td>
                    <td className="num">{p.sales.toLocaleString('en-IN')}</td>
                    <td className="num">₹{(p.revenue / 100000).toFixed(1)}L</td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <span className="num">{p.stock}</span>
                        {p.stock < 30 && <Badge variant="danger">Low</Badge>}
                        {p.stock >= 30 && p.stock < 100 && <Badge variant="warning">Med</Badge>}
                      </div>
                    </td>
                    <td>
                      <span style={{ fontSize: 'var(--text-sm)', fontWeight: 600, color: p.growth > 0 ? 'var(--color-success)' : 'var(--color-danger)' }}>
                        {p.growth > 0 ? '+' : ''}{p.growth}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}
