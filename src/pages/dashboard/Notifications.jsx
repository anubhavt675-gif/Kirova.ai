// KIROVA.AI — Notifications Page

import { useState } from 'react';
import { Bell, AlertTriangle, CheckCircle2, Info, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Card, PageHeader, Badge, Button } from '../../components/ui';
import { useNotifications } from '../../store';
import { timeAgo } from '../../utils';
import '../dashboard.css';

const TYPE_CONFIG = {
  critical: { icon: AlertTriangle, color: 'var(--color-danger)',  bg: 'var(--color-danger-muted)',  badge: 'danger'  },
  warning:  { icon: AlertTriangle, color: 'var(--color-warning)', bg: 'var(--color-warning-muted)', badge: 'warning' },
  success:  { icon: CheckCircle2,  color: 'var(--color-success)', bg: 'var(--color-success-muted)', badge: 'success' },
  info:     { icon: Info,          color: 'var(--color-info)',    bg: 'var(--color-info-muted)',    badge: 'info'    },
};

export default function NotificationsPage() {
  const { notifications, unreadCount, markRead, markAllRead } = useNotifications();
  const navigate = useNavigate();

  const handleClick = (notif) => {
    markRead(notif.id);
    if (notif.actionPath) navigate(notif.actionPath);
  };

  return (
    <div className="page-enter">
      <PageHeader
        title="Notifications"
        subtitle="Stay on top of alerts, insights, and system updates."
        actions={
          unreadCount > 0 && (
            <Button variant="secondary" size="sm" onClick={markAllRead} id="mark-all-read-btn">
              Mark all read ({unreadCount})
            </Button>
          )
        }
      />

      <Card style={{ padding: 0 }}>
        {notifications.length === 0 ? (
          <div style={{ padding: 'var(--space-16)', textAlign: 'center', color: 'var(--text-muted)' }}>
            <Bell size={32} style={{ margin: '0 auto var(--space-4)', opacity: 0.4 }} />
            <p>No notifications</p>
          </div>
        ) : (
          notifications.map(notif => {
            const cfg = TYPE_CONFIG[notif.type] || TYPE_CONFIG.info;
            const Icon = cfg.icon;
            return (
              <div
                key={notif.id}
                className={`notification-item ${!notif.read ? 'unread' : ''}`}
                onClick={() => handleClick(notif)}
                role="button"
                id={`notif-${notif.id}`}
              >
                {/* Unread dot */}
                <div style={{ paddingTop: 6, flexShrink: 0 }}>
                  <div style={{
                    width: 8, height: 8, borderRadius: '50%',
                    background: notif.read ? 'transparent' : 'var(--brand)',
                    border: notif.read ? '2px solid var(--border)' : 'none',
                    transition: 'background var(--duration-fast)',
                  }} />
                </div>

                {/* Icon */}
                <div style={{
                  width: 38, height: 38,
                  borderRadius: 'var(--radius-md)',
                  background: cfg.bg,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  color: cfg.color,
                }}>
                  <Icon size={17} />
                </div>

                {/* Content */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 'var(--space-3)' }}>
                    <span style={{ fontWeight: 'var(--fw-semibold)', fontSize: 'var(--text-sm)', color: 'var(--text-primary)' }}>{notif.title}</span>
                    <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', flexShrink: 0 }}>{timeAgo(notif.timestamp)}</span>
                  </div>
                  <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', marginTop: 3, lineHeight: 1.5 }}>{notif.message}</p>
                  {notif.action && (
                    <span style={{ fontSize: 'var(--text-xs)', color: 'var(--brand)', fontWeight: 'var(--fw-medium)', marginTop: 6, display: 'inline-block' }}>
                      {notif.action} →
                    </span>
                  )}
                </div>

                <Badge variant={cfg.badge} style={{ flexShrink: 0 }}>{notif.type}</Badge>
              </div>
            );
          })
        )}
      </Card>
    </div>
  );
}
