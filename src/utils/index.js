// Utility functions for KIROVA.AI

/**
 * Format a number as Indian Rupee (₹)
 * e.g. 2480000 → ₹24.8L  or  ₹24,80,000
 */
export function formatCurrency(value, options = {}) {
  const { compact = false, symbol = '₹' } = options;
  if (compact) {
    if (value >= 10000000) return `${symbol}${(value / 10000000).toFixed(1)}Cr`;
    if (value >= 100000)   return `${symbol}${(value / 100000).toFixed(1)}L`;
    if (value >= 1000)     return `${symbol}${(value / 1000).toFixed(1)}K`;
    return `${symbol}${value}`;
  }
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value);
}

/**
 * Format a number compactly
 * e.g. 12450 → 12.4K
 */
export function formatNumber(value, options = {}) {
  const { decimals = 1 } = options;
  if (value >= 1000000) return `${(value / 1000000).toFixed(decimals)}M`;
  if (value >= 1000)    return `${(value / 1000).toFixed(decimals)}K`;
  return String(value);
}

/**
 * Format a growth percentage
 * e.g. 12.4 → "+12.4%"
 */
export function formatGrowth(value) {
  const sign = value > 0 ? '+' : '';
  return `${sign}${value.toFixed(1)}%`;
}

/**
 * Get growth direction
 */
export function growthDirection(value) {
  if (value > 0) return 'up';
  if (value < 0) return 'down';
  return 'neutral';
}

/**
 * Format a date nicely
 */
export function formatDate(date, format = 'medium') {
  const d = typeof date === 'string' ? new Date(date) : date;
  if (format === 'short') {
    return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
  }
  if (format === 'medium') {
    return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  }
  if (format === 'long') {
    return d.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  }
  if (format === 'time') {
    return d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
  }
  return d.toLocaleDateString('en-IN');
}

/**
 * Get relative time (e.g. "2 hours ago")
 */
export function timeAgo(date) {
  const d = typeof date === 'string' ? new Date(date) : date;
  const now = new Date();
  const diff = (now - d) / 1000;

  if (diff < 60) return 'just now';
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  if (diff < 604800) return `${Math.floor(diff / 86400)}d ago`;
  return formatDate(d, 'short');
}

/**
 * Clamp a value between min and max
 */
export function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

/**
 * Generate a range of dates
 */
export function generateDateRange(days) {
  const dates = [];
  const now = new Date();
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    dates.push(d.toISOString().split('T')[0]);
  }
  return dates;
}

/**
 * Random value between min and max with optional seed
 */
export function randBetween(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Smooth number interpolation for animations
 */
export function lerp(start, end, t) {
  return start + (end - start) * t;
}

/**
 * Debounce a function
 */
export function debounce(fn, delay) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

/**
 * Get greeting based on time
 */
export function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

/**
 * Severity color mapping
 */
export const SEVERITY_COLORS = {
  critical: 'var(--color-danger)',
  warning:  'var(--color-warning)',
  info:     'var(--color-info)',
  success:  'var(--color-success)',
};

export const SEVERITY_BG = {
  critical: 'var(--color-danger-muted)',
  warning:  'var(--color-warning-muted)',
  info:     'var(--color-info-muted)',
  success:  'var(--color-success-muted)',
};
