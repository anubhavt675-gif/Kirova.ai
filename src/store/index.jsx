// KIROVA.AI — Global State (React Context)

import { createContext, useContext, useReducer, useEffect, useCallback } from 'react';
import { authService } from '../services/authService';
import { notificationsService } from '../services/index';

// ─── Auth Context ─────────────────────────────────────────────────────────────
const AuthContext = createContext(null);

const authReducer = (state, action) => {
  switch (action.type) {
    case 'SET_USER':    return { ...state, user: action.payload, loading: false };
    case 'CLEAR_USER':  return { ...state, user: null, loading: false };
    case 'SET_LOADING': return { ...state, loading: action.payload };
    default: return state;
  }
};

export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(authReducer, { user: null, loading: true });

  useEffect(() => {
    authService.getCurrentUser().then(user => {
      dispatch({ type: user ? 'SET_USER' : 'CLEAR_USER', payload: user });
    }).catch(() => dispatch({ type: 'CLEAR_USER' }));
  }, []);

  const login = useCallback(async (credentials) => {
    dispatch({ type: 'SET_LOADING', payload: true });
    const session = await authService.login(credentials);
    dispatch({ type: 'SET_USER', payload: session.user });
    return session;
  }, []);

  const signup = useCallback(async (data) => {
    dispatch({ type: 'SET_LOADING', payload: true });
    const session = await authService.signup(data);
    dispatch({ type: 'SET_USER', payload: session.user });
    return session;
  }, []);

  const logout = useCallback(async () => {
    await authService.logout();
    dispatch({ type: 'CLEAR_USER' });
  }, []);

  return (
    <AuthContext.Provider value={{ ...state, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
};

// ─── UI Context ───────────────────────────────────────────────────────────────
const UIContext = createContext(null);

export function UIProvider({ children }) {
  const [state, dispatch] = useReducer((s, a) => {
    switch (a.type) {
      case 'TOGGLE_SIDEBAR': return { ...s, sidebarCollapsed: !s.sidebarCollapsed };
      case 'SET_SIDEBAR':    return { ...s, sidebarCollapsed: a.payload };
      case 'SET_MOBILE_NAV': return { ...s, mobileNavOpen: a.payload };
      default: return s;
    }
  }, { sidebarCollapsed: false, mobileNavOpen: false });

  const toggleSidebar   = useCallback(() => dispatch({ type: 'TOGGLE_SIDEBAR' }), []);
  const setSidebar      = useCallback((v) => dispatch({ type: 'SET_SIDEBAR', payload: v }), []);
  const setMobileNav    = useCallback((v) => dispatch({ type: 'SET_MOBILE_NAV', payload: v }), []);

  return (
    <UIContext.Provider value={{ ...state, toggleSidebar, setSidebar, setMobileNav }}>
      {children}
    </UIContext.Provider>
  );
}

export const useUI = () => {
  const ctx = useContext(UIContext);
  if (!ctx) throw new Error('useUI must be used inside UIProvider');
  return ctx;
};

// ─── Notifications Context ────────────────────────────────────────────────────
const NotificationsContext = createContext(null);

export function NotificationsProvider({ children }) {
  const [notifications, setNotifications] = useReducer((s, a) => {
    switch (a.type) {
      case 'SET':      return a.payload;
      case 'MARK_READ': return s.map(n => n.id === a.payload ? { ...n, read: true } : n);
      case 'MARK_ALL': return s.map(n => ({ ...n, read: true }));
      default: return s;
    }
  }, []);

  useEffect(() => {
    notificationsService.getNotifications().then(data => {
      setNotifications({ type: 'SET', payload: data });
    }).catch(console.error);
  }, []);

  const markRead = useCallback((id) => {
    setNotifications({ type: 'MARK_READ', payload: id });
    notificationsService.markAsRead(id).catch(console.error);
  }, []);

  const markAllRead = useCallback(() => {
    setNotifications({ type: 'MARK_ALL' });
    notificationsService.markAllAsRead().catch(console.error);
  }, []);

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <NotificationsContext.Provider value={{ notifications, unreadCount, markRead, markAllRead }}>
      {children}
    </NotificationsContext.Provider>
  );
}

export const useNotifications = () => {
  const ctx = useContext(NotificationsContext);
  if (!ctx) throw new Error('useNotifications must be used inside NotificationsProvider');
  return ctx;
};
