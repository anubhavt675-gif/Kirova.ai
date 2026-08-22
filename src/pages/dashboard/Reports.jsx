// KIROVA.AI — Reports Page

import { useState, useEffect } from 'react';
import { FileText, Download, Calendar, Loader, CheckCircle2 } from 'lucide-react';
import { Card, PageHeader, Badge, Button, Skeleton } from '../../components/ui';
import { reportsService } from '../../services/index';
import { formatDate } from '../../utils';
import '../dashboard.css';

const REPORT_TYPES = [
  { id: 'daily',     label: 'Daily Report',         desc: 'Yesterday\'s key metrics and highlights' },
  { id: 'weekly',    label: 'Weekly Summary',        desc: 'This week\'s business performance'       },
  { id: 'monthly',   label: 'Monthly Report',        desc: 'Full monthly analysis with trends'       },
  { id: 'sales',     label: 'Sales Report',          desc: 'Detailed sales breakdown by product'     },
  { id: 'inventory', label: 'Inventory Report',      desc: 'Stock levels and reorder recommendations' },
  { id: 'customer',  label: 'Customer Report',       desc: 'Customer segments and retention analysis' },
  { id: 'ai_exec',   label: 'AI Executive Summary',  desc: 'AI-written executive business summary'   },
];

export default function ReportsPage() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(null);

  useEffect(() => {
    reportsService.getReports().then(setReports).finally(() => setLoading(false));
  }, []);

  const generate = async (type) => {
    setGenerating(type);
    await reportsService.generateReport(type);
    setGenerating(null);
  };

  return (
    <div className="page-enter">
      <PageHeader
        title="Reports"
        subtitle="Generate, schedule, and export business reports."
      />

      {/* Generate Report Grid */}
      <div style={{ marginBottom: 'var(--space-8)' }}>
        <h3 style={{ fontSize: 'var(--text-base)', fontWeight: 'var(--fw-semibold)', color: 'var(--text-primary)', marginBottom: 'var(--space-4)' }}>Generate Report</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--space-4)' }}>
          {REPORT_TYPES.map(r => (
            <Card key={r.id} hover style={{ cursor: 'pointer', padding: 'var(--space-5)' }} onClick={() => generate(r.id)}>
              <div style={{ width: 40, height: 40, background: 'var(--brand-muted)', border: '1px solid var(--border-brand)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--brand)', marginBottom: 'var(--space-3)' }}>
                {generating === r.id ? <Loader size={18} style={{ animation: 'spin 1s linear infinite' }} /> : <FileText size={18} />}
              </div>
              <div style={{ fontWeight: 'var(--fw-semibold)', fontSize: 'var(--text-sm)', color: 'var(--text-primary)', marginBottom: 4 }}>{r.label}</div>
              <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', lineHeight: 1.5 }}>{r.desc}</div>
            </Card>
          ))}
        </div>
      </div>

      {/* Existing Reports */}
      <Card>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-5)' }}>
          <h3 style={{ fontSize: 'var(--text-base)', fontWeight: 'var(--fw-semibold)', color: 'var(--text-primary)' }}>Recent Reports</h3>
          <Button variant="secondary" size="sm" icon={<Calendar size={14} />}>Schedule</Button>
        </div>
        {loading ? <Skeleton type="chart" height={200} /> : (
          <table className="data-table">
            <thead>
              <tr>
                <th>Report Name</th>
                <th>Type</th>
                <th>Status</th>
                <th>Size</th>
                <th>Created</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {reports.map(r => (
                <tr key={r.id}>
                  <td style={{ fontWeight: 'var(--fw-medium)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <FileText size={14} color="var(--brand)" style={{ flexShrink: 0 }} />
                      {r.name}
                    </div>
                  </td>
                  <td><Badge variant="neutral">{r.type}</Badge></td>
                  <td>
                    {r.status === 'ready'
                      ? <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--color-success)', fontSize: 'var(--text-xs)', fontWeight: 600 }}>
                          <CheckCircle2 size={13} /> Ready
                        </div>
                      : <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--color-warning)', fontSize: 'var(--text-xs)', fontWeight: 600 }}>
                          <Loader size={13} style={{ animation: 'spin 1s linear infinite' }} /> Generating
                        </div>
                    }
                  </td>
                  <td className="muted">{r.size || '—'}</td>
                  <td className="muted">{formatDate(r.createdAt, 'medium')}</td>
                  <td>
                    {r.status === 'ready' && (
                      <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
                        <Button variant="ghost" size="sm" icon={<Download size={13} />}>PDF</Button>
                        <Button variant="ghost" size="sm" icon={<Download size={13} />}>Excel</Button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Card>
    </div>
  );
}
