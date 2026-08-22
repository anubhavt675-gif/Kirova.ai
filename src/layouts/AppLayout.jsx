// KIROVA.AI — App Layout (Dashboard Shell)

import { useState, useEffect } from 'react';
import { Outlet, useNavigate, useLocation, NavLink } from 'react-router-dom';
import { LayoutDashboard, BarChart3, Sparkles, Bot, Package, Settings, Bell } from 'lucide-react';
import Sidebar from './Sidebar';
import TopBar from './TopBar';
import { useAuth, useUI, useNotifications } from '../store';

const MOBILE_NAV_ITEMS = [
  { to: '/dashboard',            icon: LayoutDashboard, label: 'Overview' },
  { to: '/dashboard/analytics',  icon: BarChart3,       label: 'Analytics' },
  { to: '/dashboard/insights',   icon: Sparkles,        label: 'Insights' },
  { to: '/dashboard/copilot',    icon: Bot,             label: 'Copilot' },
  { to: '/dashboard/notifications', icon: Bell,         label: 'Alerts', badge: true },
];

export default function AppLayout() {
  const { user, loading } = useAuth();
  const { sidebarCollapsed } = useUI();
  const { unreadCount } = useNotifications();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!loading && !user) {
      navigate('/login', { replace: true });
    }
  }, [user, loading, navigate]);

  // Close mobile nav on route change
  useEffect(() => {
    setMobileNavOpen(false);
  }, [location.pathname]);

  if (loading) {
    return (
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100vh',
        flexDirection: 'column',
        gap: 16,
      }}>
        <div style={{
          width: 40, height: 40,
          background: 'var(--brand)',
          borderRadius: 10,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontWeight: 800,
          fontSize: 16,
          color: 'var(--text-inverse)',
          animation: 'spin 1.5s linear infinite',
        }}>K</div>
        <span style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-sm)' }}>Loading KIROVA.AI...</span>
      </div>
    );
  }

  if (!user) return null;

  const marginLeft = sidebarCollapsed
    ? 'var(--sidebar-collapsed)'
    : 'var(--sidebar-width)';

  const isActive = (to) => {
    if (to === '/dashboard') return location.pathname === '/dashboard';
    return location.pathname.startsWith(to);
  };

  return (
    <div className="app-layout">
      <Sidebar
        mobileOpen={mobileNavOpen}
        onMobileClose={() => setMobileNavOpen(false)}
      />
      <TopBar onMobileMenuOpen={() => setMobileNavOpen(true)} />

      <main
        className="main-content"
        style={{ marginLeft }}
      >
        <div className="main-page page-enter">
          <Outlet />
        </div>
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="mobile-nav" aria-label="Mobile navigation">
        <div className="mobile-nav-items">
          {MOBILE_NAV_ITEMS.map(item => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/dashboard'}
              className={`mobile-nav-item ${isActive(item.to) ? 'active' : ''}`}
              aria-label={item.label}
            >
              <item.icon size={20} />
              <span>{item.label}</span>
              {item.badge && unreadCount > 0 && <span className="mobile-nav-dot" />}
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  );
}
