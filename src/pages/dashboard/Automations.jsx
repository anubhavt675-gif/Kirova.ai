// KIROVA.AI — Automations Page

import { useState, useEffect } from 'react';
import { Zap, Plus, Play, Pause, Trash2 } from 'lucide-react';
import { Card, PageHeader, Badge, Button, Skeleton, StatusDot } from '../../components/ui';
import { automationsService } from '../../services/index';
import '../dashboard.css';

export default function AutomationsPage() {
  const [automations, setAutomations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    automationsService.getAutomations().then(setAutomations).finally(() => setLoading(false));
  }, []);

  const toggle = async (id, status) => {
    const newStatus = status === 'active' ? 'paused' : 'active';
    await automationsService.updateAutomation(id, { status: newStatus });
    setAutomations(prev => prev.map(a => a.id === id ? { ...a, status: newStatus } : a));
  };

  const remove = async (id) => {
    if (!confirm('Delete this automation?')) return;
    await automationsService.deleteAutomation(id);
    setAutomations(prev => prev.filter(a => a.id !== id));
  };

  return (
    <div className="page-enter">
      <PageHeader
        title="Automations"
        subtitle="Intelligent automations that monitor, alert, and act on your business data."
        actions={<Button variant="primary" size="sm" icon={<Plus size={14} />}>New Automation</Button>}
      />

      {/* Stats row */}
      <div style={{ display: 'flex', gap: 'var(--space-4)', marginBottom: 'var(--space-6)', flexWrap: 'wrap' }}>
        {[
          { label: 'Active',  value: automations.filter(a => a.status === 'active').length,  color: 'var(--color-success)' },
          { label: 'Paused',  value: automations.filter(a => a.status === 'paused').length,  color: 'var(--color-warning)' },
          { label: 'Total',   value: automations.length,                                      color: 'var(--text-secondary)' },
        ].map(s => (
          <div key={s.label} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 16px', background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius-full)', fontSize: 'var(--text-sm)' }}>
            <span style={{ color: 'var(--text-muted)' }}>{s.label}</span>
            <span style={{ fontWeight: 700, fontFamily: 'var(--font-mono)', color: s.color }}>{s.value}</span>
          </div>
        ))}
      </div>

      {/* Automation Cards */}
      {loading
        ? [1,2,3,4].map(i => <Skeleton key={i} height={80} style={{ borderRadius: 'var(--radius-xl)', marginBottom: 12 }} />)
        : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
            {automations.map(a => (
              <Card key={a.id} style={{ padding: 'var(--space-5)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)' }}>
                  {/* Icon */}
                  <div style={{ width: 42, height: 42, borderRadius: 'var(--radius-md)', background: a.status === 'active' ? 'var(--brand-muted)' : 'var(--bg-surface-2)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: a.status === 'active' ? 'var(--brand)' : 'var(--text-muted)', flexShrink: 0 }}>
                    <Zap size={18} />
                  </div>

                  {/* Info */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', marginBottom: 4 }}>
                      <StatusDot status={a.status} />
                      <span style={{ fontWeight: 'var(--fw-semibold)', fontSize: 'var(--text-sm)', color: 'var(--text-primary)' }}>{a.name}</span>
                      <Badge variant={a.status === 'active' ? 'success' : 'neutral'}>{a.status}</Badge>
                    </div>
                    <div style={{ display: 'flex', gap: 'var(--space-4)', fontSize: 'var(--text-xs)', color: 'var(--text-muted)', flexWrap: 'wrap' }}>
                      <span><strong style={{ color: 'var(--text-secondary)' }}>Trigger:</strong> {a.trigger}</span>
                      <span><strong style={{ color: 'var(--text-secondary)' }}>Action:</strong> {a.action}</span>
                      <span>Last ran: {a.lastRun}</span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div style={{ display: 'flex', gap: 'var(--space-2)', flexShrink: 0 }}>
                    <Button
                      variant="secondary"
                      size="sm"
                      icon={a.status === 'active' ? <Pause size={13} /> : <Play size={13} />}
                      onClick={() => toggle(a.id, a.status)}
                      aria-label={a.status === 'active' ? 'Pause automation' : 'Resume automation'}
                    >
                      {a.status === 'active' ? 'Pause' : 'Resume'}
                    </Button>
                    <Button variant="danger" size="sm" icon={<Trash2 size={13} />} onClick={() => remove(a.id)} aria-label="Delete automation" />
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )
      }
    </div>
  );
}
