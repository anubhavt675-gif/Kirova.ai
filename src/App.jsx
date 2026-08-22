// KIROVA.AI — App Router

import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, UIProvider, NotificationsProvider } from './store';
import AppLayout from './layouts/AppLayout';

// ── Eager Load ────────────────────────────────────────────────────────────────
import LandingPage  from './pages/Landing';
import LoginPage    from './pages/Login';
import SignupPage   from './pages/Signup';

// ── Lazy Load (Dashboard Pages) ───────────────────────────────────────────────
const Overview      = lazy(() => import('./pages/dashboard/Overview'));
const Analytics     = lazy(() => import('./pages/dashboard/Analytics'));
const Insights      = lazy(() => import('./pages/dashboard/Insights'));
const Copilot       = lazy(() => import('./pages/dashboard/Copilot'));
const Forecasting   = lazy(() => import('./pages/dashboard/Forecasting'));
const Customers     = lazy(() => import('./pages/dashboard/Customers'));
const Sales         = lazy(() => import('./pages/dashboard/Sales'));
const Inventory     = lazy(() => import('./pages/dashboard/Inventory'));
const Reports       = lazy(() => import('./pages/dashboard/Reports'));
const Automations   = lazy(() => import('./pages/dashboard/Automations'));
const DataSources   = lazy(() => import('./pages/dashboard/DataSources'));
const Upload        = lazy(() => import('./pages/dashboard/Upload'));
const Notifications = lazy(() => import('./pages/dashboard/Notifications'));
const Settings      = lazy(() => import('./pages/dashboard/Settings'));

// ── Page Fallback ─────────────────────────────────────────────────────────────
function PageLoader() {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      height: '60vh',
      flexDirection: 'column',
      gap: 16,
    }}>
      <div style={{
        width: 32, height: 32,
        background: 'var(--brand)',
        borderRadius: 8,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontWeight: 800,
        fontSize: 14,
        color: 'var(--text-inverse)',
        animation: 'spin 1.2s linear infinite',
      }}>K</div>
      <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>Loading...</span>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <UIProvider>
          <NotificationsProvider>
            <Routes>
              {/* Public */}
              <Route path="/"       element={<LandingPage />} />
              <Route path="/login"  element={<LoginPage />}   />
              <Route path="/signup" element={<SignupPage />}   />

              {/* Dashboard (protected via AppLayout) */}
              <Route path="/dashboard" element={<AppLayout />}>
                <Route index element={
                  <Suspense fallback={<PageLoader />}><Overview /></Suspense>
                } />
                <Route path="analytics" element={
                  <Suspense fallback={<PageLoader />}><Analytics /></Suspense>
                } />
                <Route path="insights" element={
                  <Suspense fallback={<PageLoader />}><Insights /></Suspense>
                } />
                <Route path="copilot" element={
                  <Suspense fallback={<PageLoader />}><Copilot /></Suspense>
                } />
                <Route path="forecasting" element={
                  <Suspense fallback={<PageLoader />}><Forecasting /></Suspense>
                } />
                <Route path="customers" element={
                  <Suspense fallback={<PageLoader />}><Customers /></Suspense>
                } />
                <Route path="sales" element={
                  <Suspense fallback={<PageLoader />}><Sales /></Suspense>
                } />
                <Route path="inventory" element={
                  <Suspense fallback={<PageLoader />}><Inventory /></Suspense>
                } />
                <Route path="reports" element={
                  <Suspense fallback={<PageLoader />}><Reports /></Suspense>
                } />
                <Route path="automations" element={
                  <Suspense fallback={<PageLoader />}><Automations /></Suspense>
                } />
                <Route path="data-sources" element={
                  <Suspense fallback={<PageLoader />}><DataSources /></Suspense>
                } />
                <Route path="upload" element={
                  <Suspense fallback={<PageLoader />}><Upload /></Suspense>
                } />
                <Route path="notifications" element={
                  <Suspense fallback={<PageLoader />}><Notifications /></Suspense>
                } />
                <Route path="settings" element={
                  <Suspense fallback={<PageLoader />}><Settings /></Suspense>
                } />
              </Route>

              {/* Fallback */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </NotificationsProvider>
        </UIProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
