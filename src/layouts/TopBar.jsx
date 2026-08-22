// KIROVA.AI — Top Bar

import { useState, useRef, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Search, Bell, Menu, LogOut, Settings, User } from 'lucide-react';
import { Avatar } from '../components/ui';
import { useAuth, useNotifications, useUI } from '../store';

export default function TopBar({ onMobileMenuOpen }) {
  const { user, logout } = useAuth();
  const { unreadCount } = useNotifications();
  const { sidebarCollapsed } = useUI();
  const navigate = useNavigate();
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const menuRef = useRef(null);

  const sidebarW = sidebarCollapsed
    ? 'var(--sidebar-collapsed)'
    : 'var(--sidebar-width)';

  // Close menu on outside click
  useEffect(() => {
    const handler = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleLogout = async () => {
    setUserMenuOpen(false);
    await logout();
    navigate('/login');
  };

  return (
    <header
      className="topbar"
      style={{ left: `var(--sidebar-width, ${sidebarW})` }}
    >
      {/* Mobile hamburger */}
      <button
        className="topbar-icon-btn"
        onClick={onMobileMenuOpen}
        aria-label="Open menu"
        style={{ display: 'none' }}
        id="mobile-menu-btn"
      >
        <Menu size={20} />
      </button>

      {/* Search */}
      <div className="topbar-search">
        <Search className="topbar-search-icon" size={15} />
        <input
          type="search"
          placeholder="Search metrics, insights, reports..."
          aria-label="Search"
          id="topbar-search"
        />
      </div>

      {/* Right Actions */}
      <div className="topbar-actions">
        {/* Notifications */}
        <Link to="/dashboard/notifications">
          <button className="topbar-icon-btn" aria-label={`Notifications (${unreadCount} unread)`} id="topbar-notifications">
            <Bell size={18} />
            {unreadCount > 0 && <span className="topbar-notif-dot" />}
          </button>
        </Link>

        {/* User Menu */}
        <div className="dropdown" ref={menuRef}>
          <div
            className="topbar-user"
            onClick={() => setUserMenuOpen(v => !v)}
            role="button"
            aria-expanded={userMenuOpen}
            aria-label="User menu"
            id="topbar-user-menu-trigger"
          >
            <Avatar name={user?.name || 'A'} size="sm" />
            <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.3 }}>
              <span className="topbar-user-name">{user?.name || 'Anubhav'}</span>
              <span className="topbar-user-role">{user?.plan === 'pro' ? 'Pro Plan' : 'Free Plan'}</span>
            </div>
          </div>

          {userMenuOpen && (
            <div className="dropdown-menu" style={{ right: 0, minWidth: 200 }}>
              <div style={{ padding: '8px 12px 10px', borderBottom: '1px solid var(--border)' }}>
                <div style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--fw-semibold)', color: 'var(--text-primary)' }}>
                  {user?.name}
                </div>
                <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', marginTop: 2 }}>
                  {user?.email}
                </div>
              </div>
              <div className="dropdown-item" onClick={() => { navigate('/dashboard/settings'); setUserMenuOpen(false); }}>
                <Settings size={15} />
                Settings
              </div>
              <div className="dropdown-divider" />
              <div className="dropdown-item danger" onClick={handleLogout} id="logout-btn">
                <LogOut size={15} />
                Sign out
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
