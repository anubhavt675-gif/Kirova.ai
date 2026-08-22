// KIROVA.AI — UI Primitive Components

import { forwardRef } from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

// ── Button ────────────────────────────────────────────────────────────────────
export const Button = forwardRef(({
  variant = 'primary',
  size = 'md',
  loading = false,
  icon,
  iconRight,
  children,
  className = '',
  as: Tag = 'button',
  ...props
}, ref) => (
  <Tag
    ref={ref}
    className={`btn btn-${variant} btn-${size} ${loading ? 'btn-loading' : ''} ${className}`}
    disabled={loading || props.disabled}
    {...props}
  >
    {loading && <span className="btn-spinner" />}
    {!loading && icon}
    {children}
    {iconRight}
  </Tag>
));
Button.displayName = 'Button';

// ── Card ──────────────────────────────────────────────────────────────────────
export function Card({ children, className = '', hover = false, size = 'default', ...props }) {
  return (
    <div
      className={`card ${size === 'sm' ? 'card-sm' : size === 'lg' ? 'card-lg' : ''} ${hover ? 'card-hover' : ''} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

// ── Badge ─────────────────────────────────────────────────────────────────────
export function Badge({ variant = 'neutral', children, className = '', dot = false }) {
  return (
    <span className={`badge badge-${variant} ${className}`}>
      {dot && <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'currentColor', flexShrink: 0 }} />}
      {children}
    </span>
  );
}

// ── Input ─────────────────────────────────────────────────────────────────────
export const Input = forwardRef(({
  label,
  error,
  icon: Icon,
  className = '',
  wrapperClassName = '',
  type = 'text',
  ...props
}, ref) => (
  <div className={`input-wrapper ${wrapperClassName}`}>
    {label && <label className="input-label">{label}</label>}
    <div className={`input-with-icon ${error ? 'input-error' : ''}`}>
      {Icon && <span className="input-icon"><Icon size={16} /></span>}
      <input
        ref={ref}
        type={type}
        className={`input-field ${className}`}
        {...props}
      />
    </div>
    {error && <span className="input-error-msg">{error}</span>}
  </div>
));
Input.displayName = 'Input';

// ── Skeleton ──────────────────────────────────────────────────────────────────
export function Skeleton({ type = 'line', width, height, className = '', style = {} }) {
  return (
    <div
      className={`skeleton skeleton-${type} ${className}`}
      style={{ width, height, ...style }}
    />
  );
}

export function SkeletonCard() {
  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Skeleton type="line" width="40%" />
        <Skeleton width={40} height={40} style={{ borderRadius: 10 }} />
      </div>
      <Skeleton type="title" width="60%" />
      <Skeleton type="line" width="50%" />
    </div>
  );
}

// ── Tabs ──────────────────────────────────────────────────────────────────────
export function Tabs({ tabs, active, onChange }) {
  return (
    <div className="tabs" role="tablist">
      {tabs.map(tab => (
        <button
          key={tab.value}
          role="tab"
          aria-selected={active === tab.value}
          className={`tab-btn ${active === tab.value ? 'active' : ''}`}
          onClick={() => onChange(tab.value)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}

// ── Avatar ────────────────────────────────────────────────────────────────────
export function Avatar({ name = '', src, size = 'md' }) {
  const initials = name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
  if (src) return <img src={src} alt={name} className={`avatar avatar-${size}`} style={{ objectFit: 'cover' }} />;
  return <div className={`avatar avatar-${size}`}>{initials}</div>;
}

// ── Progress Bar ──────────────────────────────────────────────────────────────
export function ProgressBar({ value, max = 100, variant }) {
  const pct = Math.min((value / max) * 100, 100);
  const cls = pct >= 90 ? 'danger' : pct >= 70 ? 'warning' : '';
  return (
    <div className="progress-bar">
      <div className={`progress-fill ${variant || cls}`} style={{ width: `${pct}%` }} />
    </div>
  );
}

// ── Growth Indicator ──────────────────────────────────────────────────────────
export function GrowthBadge({ value, period }) {
  const dir = value > 0 ? 'up' : value < 0 ? 'down' : 'neutral';
  const Icon = value > 0 ? TrendingUp : value < 0 ? TrendingDown : Minus;
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <span className={`kpi-growth ${dir}`}>
        <Icon size={14} />
        {Math.abs(value).toFixed(1)}%
      </span>
      {period && <span className="kpi-period">{period}</span>}
    </div>
  );
}

// ── Empty State ───────────────────────────────────────────────────────────────
export function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="empty-state">
      {Icon && (
        <div className="empty-icon">
          <Icon size={24} />
        </div>
      )}
      <h3 className="empty-title">{title}</h3>
      {description && <p className="empty-desc">{description}</p>}
      {action}
    </div>
  );
}

// ── Modal ─────────────────────────────────────────────────────────────────────
export function Modal({ open, onClose, title, children, footer }) {
  if (!open) return null;
  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal" role="dialog" aria-modal="true" aria-label={title}>
        <div className="modal-header">
          <h2 style={{ fontSize: 'var(--text-lg)', fontWeight: 'var(--fw-semibold)' }}>{title}</h2>
          <button className="btn btn-ghost btn-sm" onClick={onClose} aria-label="Close">✕</button>
        </div>
        <div className="modal-body">{children}</div>
        {footer && <div className="modal-footer">{footer}</div>}
      </div>
    </div>
  );
}

// ── Section Header ────────────────────────────────────────────────────────────
export function SectionHeader({ title, subtitle, action }) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 'var(--space-4)', marginBottom: 'var(--space-6)' }}>
      <div>
        <h2 style={{ fontSize: 'var(--text-xl)', fontWeight: 'var(--fw-semibold)', color: 'var(--text-primary)', lineHeight: 1.3 }}>{title}</h2>
        {subtitle && <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', marginTop: 4 }}>{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

// ── Page Header ───────────────────────────────────────────────────────────────
export function PageHeader({ title, subtitle, actions, children }) {
  return (
    <div style={{ marginBottom: 'var(--space-8)' }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 'var(--space-4)' }}>
        <div>
          <h1 style={{ fontSize: 'var(--text-2xl)', fontWeight: 'var(--fw-bold)', color: 'var(--text-primary)', lineHeight: 1.3 }}>{title}</h1>
          {subtitle && <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', marginTop: 4 }}>{subtitle}</p>}
        </div>
        {actions && <div style={{ display: 'flex', gap: 'var(--space-3)', alignItems: 'center', flexShrink: 0 }}>{actions}</div>}
      </div>
      {children}
    </div>
  );
}

// ── Divider ───────────────────────────────────────────────────────────────────
export function Divider({ label, style: s }) {
  if (!label) return <hr style={{ border: 'none', borderTop: '1px solid var(--border)', margin: '0', ...s }} />;
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', ...s }}>
      <hr style={{ flex: 1, border: 'none', borderTop: '1px solid var(--border)' }} />
      <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>{label}</span>
      <hr style={{ flex: 1, border: 'none', borderTop: '1px solid var(--border)' }} />
    </div>
  );
}

// ── Status Dot ────────────────────────────────────────────────────────────────
export function StatusDot({ status }) {
  const colors = { active: 'var(--color-success)', paused: 'var(--color-warning)', error: 'var(--color-danger)', idle: 'var(--text-muted)' };
  return (
    <span style={{
      width: 8, height: 8,
      borderRadius: '50%',
      background: colors[status] || 'var(--text-muted)',
      display: 'inline-block',
      flexShrink: 0,
      boxShadow: status === 'active' ? `0 0 6px ${colors.active}` : 'none',
    }} />
  );
}
