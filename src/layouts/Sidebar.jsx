// KIROVA.AI — Sidebar Component

import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard, BarChart3, Sparkles, TrendingUp,
  Users, ShoppingCart, Package, FileText, Bot,
  Zap, Database, Upload, Bell, Settings,
  ChevronLeft, ChevronRight, Menu,
} from 'lucide-react';
import { useUI, useNotifications } from '../store';

const NAV_SECTIONS = [
  {
    label: 'Overview',
    items: [
      { to: '/dashboard',           icon: LayoutDashboard, label: 'Overview'     },
      { to: '/dashboard/analytics', icon: BarChart3,       label: 'Analytics'    },
    ],
  },
  {
    label: 'AI & Intelligence',
    items: [
      { to: '/dashboard/insights',   icon: Sparkles,    label: 'AI Insights'  },
      { to: '/dashboard/copilot',    icon: Bot,         label: 'AI Copilot'   },
      { to: '/dashboard/forecasting',icon: TrendingUp,  label: 'Forecasting'  },
    ],
  },
  {
    label: 'Business',
    items: [
      { to: '/dashboard/customers',  icon: Users,          label: 'Customers'   },
      { to: '/dashboard/sales',      icon: ShoppingCart,   label: 'Sales'       },
      { to: '/dashboard/inventory',  icon: Package,        label: 'Inventory'   },
    ],
  },
  {
    label: 'Operations',
    items: [
      { to: '/dashboard/reports',      icon: FileText,  label: 'Reports'       },
      { to: '/dashboard/automations',  icon: Zap,       label: 'Automations'  },
      { to: '/dashboard/data-sources', icon: Database,  label: 'Data Sources' },
      { to: '/dashboard/upload',       icon: Upload,    label: 'Upload Data'  },
    ],
  },
  {
    label: 'Account',
    items: [
      { to: '/dashboard/notifications', icon: Bell,     label: 'Notifications', badge: true },
      { to: '/dashboard/settings',      icon: Settings, label: 'Settings'       },
    ],
  },
];

export default function Sidebar({ mobileOpen, onMobileClose }) {
  const { sidebarCollapsed, toggleSidebar } = useUI();
  const { unreadCount } = useNotifications();
  const location = useLocation();

  const isActive = (to) => {
    if (to === '/dashboard') return location.pathname === '/dashboard';
    return location.pathname.startsWith(to);
  };

  return (
    <>
      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="sidebar-overlay" onClick={onMobileClose} />
      )}

      <nav
        className={`sidebar ${sidebarCollapsed ? 'collapsed' : ''} ${mobileOpen ? 'mobile-open' : ''}`}
        aria-label="Main navigation"
      >
        {/* Logo */}
        <NavLink to="/dashboard" className="sidebar-logo" onClick={() => onMobileClose?.()}>
          <div className="sidebar-logo-mark">K</div>
          <span className="sidebar-logo-text">KIROVA<span>.AI</span></span>
        </NavLink>

        {/* Navigation */}
        <div className="sidebar-nav">
          {NAV_SECTIONS.map(section => (
            <div key={section.label} className="sidebar-section">
              <div className="sidebar-section-label">{section.label}</div>
              {section.items.map(item => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/dashboard'}
                  onClick={() => onMobileClose?.()}
                  className={`sidebar-item ${isActive(item.to) ? 'active' : ''}`}
                  title={sidebarCollapsed ? item.label : undefined}
                >
                  <span className="sidebar-item-icon">
                    <item.icon size={18} />
                  </span>
                  <span className="sidebar-item-label">{item.label}</span>
                  {item.badge && unreadCount > 0 && (
                    <span className="sidebar-item-badge">{unreadCount}</span>
                  )}
                </NavLink>
              ))}
            </div>
          ))}
        </div>

        {/* Collapse Toggle */}
        <div className="sidebar-footer">
          <button
            className="sidebar-collapse-btn"
            onClick={toggleSidebar}
            aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            title={sidebarCollapsed ? 'Expand' : 'Collapse'}
          >
            {sidebarCollapsed
              ? <ChevronRight size={18} />
              : <><ChevronLeft size={16} style={{ marginRight: 6 }} /><span style={{ fontSize: 'var(--text-xs)', opacity: 0.8 }}>Collapse</span></>
            }
          </button>
        </div>
      </nav>
    </>
  );
}
