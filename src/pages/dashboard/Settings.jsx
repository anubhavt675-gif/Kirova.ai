// KIROVA.AI — Settings Page

import { useState } from 'react';
import {
  User, Building2, Users2, Database, Bell,
  Shield, Code2, CreditCard, Bot, Save,
} from 'lucide-react';
import { Card, PageHeader, Input, Button, Badge } from '../../components/ui';
import { useAuth } from '../../store';
import '../dashboard.css';

const NAV_ITEMS = [
  { id: 'profile',       icon: User,        label: 'Profile'         },
  { id: 'business',      icon: Building2,   label: 'Business'        },
  { id: 'team',          icon: Users2,       label: 'Team'            },
  { id: 'data',          icon: Database,    label: 'Data Sources'    },
  { id: 'notifications', icon: Bell,        label: 'Notifications'   },
  { id: 'security',      icon: Shield,      label: 'Security'        },
  { id: 'api',           icon: Code2,       label: 'API'             },
  { id: 'billing',       icon: CreditCard,  label: 'Billing'         },
  { id: 'ai',            icon: Bot,         label: 'AI Preferences'  },
];

function ProfileSettings({ user }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <div>
        <h3 style={{ fontSize: 'var(--text-base)', fontWeight: 'var(--fw-semibold)', color: 'var(--text-primary)', marginBottom: 'var(--space-5)' }}>Profile Information</h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
          <Input label="Full Name" defaultValue={user?.name} />
          <Input label="Email Address" type="email" defaultValue={user?.email} />
        </div>
        <div style={{ marginTop: 'var(--space-4)' }}>
          <Input label="Job Title" defaultValue="Founder & CEO" />
        </div>
      </div>
      <div style={{ paddingTop: 'var(--space-6)', borderTop: '1px solid var(--border)' }}>
        <Button variant="primary" size="md" icon={<Save size={14} />}>Save Changes</Button>
      </div>
    </div>
  );
}

function BusinessSettings({ user }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <h3 style={{ fontSize: 'var(--text-base)', fontWeight: 'var(--fw-semibold)', color: 'var(--text-primary)' }}>Business Details</h3>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
        <Input label="Business Name" defaultValue={user?.businessName} />
        <Input label="Industry" defaultValue="E-commerce" />
        <Input label="Business Size" defaultValue="11-50 employees" />
        <Input label="Country" defaultValue="India" />
      </div>
      <div style={{ paddingTop: 'var(--space-4)', borderTop: '1px solid var(--border)' }}>
        <Button variant="primary" size="md" icon={<Save size={14} />}>Save Changes</Button>
      </div>
    </div>
  );
}

function NotificationSettings() {
  const items = [
    { label: 'AI Insight Alerts',      desc: 'When KIROVA detects new opportunities or risks',           defaultOn: true  },
    { label: 'Revenue Anomalies',       desc: 'Unusual spikes or drops in revenue',                       defaultOn: true  },
    { label: 'Inventory Warnings',      desc: 'When products are running low',                            defaultOn: true  },
    { label: 'Weekly Reports',          desc: 'Automatic weekly business summary',                        defaultOn: true  },
    { label: 'Forecast Updates',        desc: 'When AI forecasts are refreshed',                          defaultOn: false },
    { label: 'Data Sync Alerts',        desc: 'When data sources fail to sync',                           defaultOn: true  },
    { label: 'Marketing Emails',        desc: 'Product updates and feature announcements from KIROVA.AI', defaultOn: false },
  ];
  return (
    <div>
      <h3 style={{ fontSize: 'var(--text-base)', fontWeight: 'var(--fw-semibold)', color: 'var(--text-primary)', marginBottom: 'var(--space-5)' }}>Notification Preferences</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
        {items.map(item => (
          <ToggleRow key={item.label} {...item} />
        ))}
      </div>
    </div>
  );
}

function ToggleRow({ label, desc, defaultOn }) {
  const [on, setOn] = useState(defaultOn);
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: 'var(--space-4) 0', borderBottom: '1px solid var(--border)' }}>
      <div>
        <div style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--fw-medium)', color: 'var(--text-primary)' }}>{label}</div>
        <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', marginTop: 2 }}>{desc}</div>
      </div>
      <button
        onClick={() => setOn(v => !v)}
        style={{
          width: 44, height: 24,
          borderRadius: 99,
          background: on ? 'var(--brand)' : 'var(--border)',
          border: 'none',
          cursor: 'pointer',
          position: 'relative',
          transition: 'background var(--duration-base)',
          flexShrink: 0,
        }}
        aria-pressed={on}
        aria-label={label}
      >
        <div style={{
          width: 18, height: 18,
          borderRadius: '50%',
          background: 'white',
          position: 'absolute',
          top: 3,
          left: on ? 23 : 3,
          transition: 'left var(--duration-base)',
          boxShadow: '0 1px 3px rgba(0,0,0,0.3)',
        }} />
      </button>
    </div>
  );
}

function APISettings() {
  return (
    <div>
      <h3 style={{ fontSize: 'var(--text-base)', fontWeight: 'var(--fw-semibold)', color: 'var(--text-primary)', marginBottom: 'var(--space-5)' }}>API Access</h3>
      <div style={{ padding: 'var(--space-5)', background: 'var(--bg-surface-2)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', marginBottom: 'var(--space-4)' }}>
        <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', marginBottom: 8 }}>API Key</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
          <code style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-sm)', color: 'var(--text-primary)', flex: 1, background: 'var(--bg-surface)', padding: '8px 12px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }}>
            kirova_sk_••••••••••••••••••••••••••••••
          </code>
          <Button variant="secondary" size="sm">Reveal</Button>
          <Button variant="secondary" size="sm">Rotate</Button>
        </div>
      </div>
      <Badge variant="info">REST API coming in v2.0</Badge>
    </div>
  );
}

function BillingSettings() {
  return (
    <div>
      <h3 style={{ fontSize: 'var(--text-base)', fontWeight: 'var(--fw-semibold)', color: 'var(--text-primary)', marginBottom: 'var(--space-5)' }}>Billing & Plan</h3>
      <div style={{ padding: 'var(--space-6)', background: 'var(--brand-muted)', border: '1px solid var(--border-brand)', borderRadius: 'var(--radius-xl)', marginBottom: 'var(--space-5)' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontWeight: 'var(--fw-bold)', fontSize: 'var(--text-lg)', color: 'var(--text-primary)' }}>Pro Plan</div>
            <div style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', marginTop: 4 }}>₹2,999/month · Renews Sep 1, 2026</div>
          </div>
          <Badge variant="success">Active</Badge>
        </div>
        <div style={{ marginTop: 'var(--space-4)', paddingTop: 'var(--space-4)', borderTop: '1px solid var(--border-brand)', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-4)' }}>
          {[
            { label: 'Data Sources', value: '1 / 10 connected' },
            { label: 'Team Members', value: '1 / 5 added'       },
            { label: 'AI Queries',   value: '124 / ∞ this month' },
          ].map(f => (
            <div key={f.label}>
              <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>{f.label}</div>
              <div style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--fw-medium)', color: 'var(--text-primary)', marginTop: 2 }}>{f.value}</div>
            </div>
          ))}
        </div>
      </div>
      <Button variant="secondary" size="md">Manage Billing</Button>
    </div>
  );
}

function AIPreferences() {
  return (
    <div>
      <h3 style={{ fontSize: 'var(--text-base)', fontWeight: 'var(--fw-semibold)', color: 'var(--text-primary)', marginBottom: 'var(--space-5)' }}>AI Preferences</h3>
      {[
        { label: 'Automatic Insights',       desc: 'KIROVA runs analysis automatically every 24h',          defaultOn: true  },
        { label: 'Proactive Alerts',         desc: 'AI monitors and alerts without manual prompting',       defaultOn: true  },
        { label: 'Business Context Learning', desc: 'KIROVA learns from your business patterns over time',  defaultOn: true  },
        { label: 'Benchmark Comparison',     desc: 'Compare metrics with industry benchmarks',              defaultOn: false },
      ].map(item => <ToggleRow key={item.label} {...item} />)}
    </div>
  );
}

function PlaceholderSection({ title }) {
  return (
    <div>
      <h3 style={{ fontSize: 'var(--text-base)', fontWeight: 'var(--fw-semibold)', color: 'var(--text-primary)', marginBottom: 'var(--space-5)' }}>{title}</h3>
      <div style={{ padding: 'var(--space-10)', textAlign: 'center', background: 'var(--bg-surface-2)', borderRadius: 'var(--radius-xl)', border: '1px dashed var(--border)' }}>
        <p style={{ color: 'var(--text-muted)', fontSize: 'var(--text-sm)' }}>This section is being developed.</p>
      </div>
    </div>
  );
}

const SECTIONS = {
  profile:       (user) => <ProfileSettings user={user} />,
  business:      (user) => <BusinessSettings user={user} />,
  team:          ()     => <PlaceholderSection title="Team Members" />,
  data:          ()     => <PlaceholderSection title="Connected Data Sources" />,
  notifications: ()     => <NotificationSettings />,
  security:      ()     => <PlaceholderSection title="Security & Password" />,
  api:           ()     => <APISettings />,
  billing:       ()     => <BillingSettings />,
  ai:            ()     => <AIPreferences />,
};

export default function SettingsPage() {
  const { user } = useAuth();
  const [active, setActive] = useState('profile');

  return (
    <div className="page-enter">
      <PageHeader title="Settings" subtitle="Manage your account, business, and AI preferences." />

      <div className="settings-layout">
        {/* Nav */}
        <Card style={{ padding: 'var(--space-3)', alignSelf: 'start', position: 'sticky', top: 'calc(var(--topbar-height) + var(--space-4))' }}>
          <div className="settings-nav">
            {NAV_ITEMS.map(item => (
              <button
                key={item.id}
                className={`settings-nav-item ${active === item.id ? 'active' : ''}`}
                onClick={() => setActive(item.id)}
                id={`settings-nav-${item.id}`}
              >
                <item.icon size={16} />
                {item.label}
              </button>
            ))}
          </div>
        </Card>

        {/* Content */}
        <Card>
          {SECTIONS[active]?.(user) || <PlaceholderSection title="Settings" />}
        </Card>
      </div>
    </div>
  );
}
