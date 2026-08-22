// KIROVA.AI — Data Sources Page

import { useState, useEffect } from 'react';
import { Database, FileText, Globe, ShoppingBag, Building2, LayoutGrid, Code2, Table2, CheckCircle2, Plus, RefreshCw } from 'lucide-react';
import { Card, PageHeader, Badge, Button, Skeleton } from '../../components/ui';
import { dataSourceService } from '../../services/index';
import '../dashboard.css';

const ICON_MAP = {
  'file-text': FileText, 'table-2': Table2, 'layout-grid': LayoutGrid,
  'code-2': Code2, 'database': Database, 'shopping-bag': ShoppingBag,
  'globe': Globe, 'building-2': Building2,
};

export default function DataSourcesPage() {
  const [sources, setSources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [connecting, setConnecting] = useState(null);
  const [syncing, setSyncing] = useState(null);

  useEffect(() => {
    dataSourceService.getDataSources().then(setSources).finally(() => setLoading(false));
  }, []);

  const connect = async (id) => {
    setConnecting(id);
    await dataSourceService.connectDataSource(id);
    setSources(prev => prev.map(s => s.id === id ? { ...s, connected: true, lastSync: 'just now' } : s));
    setConnecting(null);
  };

  const sync = async (id) => {
    setSyncing(id);
    const result = await dataSourceService.syncDataSource(id);
    setSources(prev => prev.map(s => s.id === id ? { ...s, records: result.records.toLocaleString('en-IN'), lastSync: 'just now' } : s));
    setSyncing(null);
  };

  const categories = [...new Set(sources.map(s => s.category))];

  return (
    <div className="page-enter">
      <PageHeader
        title="Data Sources"
        subtitle="Connect your business data to unlock KIROVA.AI insights."
        actions={<Button variant="primary" size="sm" icon={<Plus size={14} />}>Add Source</Button>}
      />

      {loading ? (
        <div className="datasource-grid">
          {[1,2,3,4,5,6].map(i => <Skeleton key={i} height={160} style={{ borderRadius: 'var(--radius-xl)' }} />)}
        </div>
      ) : categories.map(cat => (
        <div key={cat} style={{ marginBottom: 'var(--space-8)' }}>
          <h3 style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--fw-semibold)', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 'var(--space-4)' }}>
            {cat.charAt(0).toUpperCase() + cat.slice(1)}
          </h3>
          <div className="datasource-grid">
            {sources.filter(s => s.category === cat).map(source => {
              const Icon = ICON_MAP[source.icon] || Database;
              return (
                <div key={source.id} className={`datasource-card ${source.connected ? 'connected' : ''}`}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
                    <div className="datasource-icon"><Icon size={20} /></div>
                    {source.connected && <Badge variant="success" dot>Connected</Badge>}
                  </div>
                  <div>
                    <div style={{ fontWeight: 'var(--fw-semibold)', fontSize: 'var(--text-sm)', color: 'var(--text-primary)', marginBottom: 4 }}>{source.name}</div>
                    {source.connected && source.records && (
                      <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>{source.records} records · Synced {source.lastSync}</div>
                    )}
                    {!source.connected && <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>Not connected</div>}
                  </div>
                  <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
                    {source.connected ? (
                      <Button
                        variant="secondary"
                        size="sm"
                        loading={syncing === source.id}
                        icon={<RefreshCw size={13} />}
                        onClick={() => sync(source.id)}
                      >
                        Sync
                      </Button>
                    ) : (
                      <Button
                        variant="primary"
                        size="sm"
                        loading={connecting === source.id}
                        icon={<Plus size={13} />}
                        onClick={() => connect(source.id)}
                        id={`connect-${source.id}`}
                      >
                        Connect
                      </Button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
