// KIROVA.AI — AI Copilot Service
// Future: Connect to custom KIROVA LLM API

import { copilotHistory } from '../data/demo';

function delay(ms) { return new Promise(res => setTimeout(res, ms)); }

// Canned intelligent responses for demo
const CANNED_RESPONSES = {
  revenue: {
    content: "Based on your data, revenue this month is **₹24.8L**, up **12.4%** from last month. The primary driver is Electronics (+18.4%). However, I noticed a 3-day dip mid-week — this coincided with warehouse delays affecting 142 orders.",
    metrics: [
      { label: 'Total Revenue',    value: '₹24.8L', change: 12.4  },
      { label: 'Electronics',      value: '₹8.2L',  change: 18.4  },
      { label: 'Apparel',          value: '₹5.4L',  change: 8.7   },
      { label: 'Affected Orders',  value: '142',     change: null  },
    ],
    actions: ['View Revenue Analytics', 'Investigate Logistics Delay', 'View Category Breakdown'],
  },
  products: {
    content: "Your **top performer** is Wireless Earbuds Pro X with 842 units sold (₹3.4L revenue). Smart Fitness Band 3 and Premium Yoga Mat are also trending up. Notably, Bamboo Desk Organizer is your fastest-growing SKU at **+41.3% growth**.",
    metrics: [
      { label: 'Earbuds Pro X',   value: '842 units', change: 18.4 },
      { label: 'Fitness Band 3',  value: '731 units', change: 12.1 },
      { label: 'Desk Organizer',  value: '512 units', change: 41.3 },
    ],
    actions: ['View All Products', 'Manage Inventory', 'View Sales Report'],
  },
  forecast: {
    content: "KIROVA forecasts **₹28.5L** revenue next month (August 2026). Based on current trends, order volume should reach **4,200–4,600**. The forecast confidence is **82%**. Key risk: inventory shortage on 4 products could suppress revenue by up to ₹1.8L.",
    metrics: [
      { label: 'Forecast Revenue',   value: '₹28.5L',  change: 14.9 },
      { label: 'Forecast Orders',    value: '~4,400',   change: 14.5 },
      { label: 'Confidence',         value: '82%',      change: null },
      { label: 'Risk (stock-out)',   value: '-₹1.8L',   change: null },
    ],
    actions: ['View Full Forecast', 'Check Inventory Risks', 'Plan Inventory'],
  },
  customers: {
    content: "**12,450 customers** are active. Your repeat purchase rate improved by **9.4%**. However, 680 customers are flagged as 'At Risk' — they haven't purchased in 45+ days. A targeted re-engagement campaign could recover ~₹2.1L in potential revenue.",
    metrics: [
      { label: 'Total Customers',  value: '12,450', change: 5.2  },
      { label: 'Repeat Rate',      value: '+9.4%',  change: 9.4  },
      { label: 'At Risk',          value: '680',    change: null },
      { label: 'Potential Uplift', value: '₹2.1L', change: null },
    ],
    actions: ['View Customer Analytics', 'Create Re-engagement Campaign', 'View At-Risk Segment'],
  },
  inventory: {
    content: "**4 products** are critically low on stock. Gaming Mouse X500 has only 2 days of inventory left at current sales velocity. Noise-Cancel Headphones have 4 days. Given a 7–10 day reorder lead time, you need to act **immediately**.",
    metrics: [
      { label: 'Gaming Mouse X500',       value: '11 units', change: null },
      { label: 'Noise-Cancel Headphone',  value: '22 units', change: null },
      { label: 'Portable Charger 20K',    value: '56 units', change: null },
      { label: 'Lead Time',               value: '7–10 days',change: null },
    ],
    actions: ['Place Reorder', 'View Inventory Report', 'Set Stock Alerts'],
  },
  summary: {
    content: "Here's your **August 2026 business summary**: Revenue is ₹24.8L (+12.4%), 3,842 orders, 12,450 customers. Electronics is your top category. Key risk: 4 stock-outs imminent. Key opportunity: re-engage 680 at-risk customers. AI forecast shows ₹28.5L next month.",
    metrics: [
      { label: 'Revenue',    value: '₹24.8L', change: 12.4 },
      { label: 'Orders',     value: '3,842',  change: 8.7  },
      { label: 'Customers',  value: '12,450', change: 5.2  },
      { label: 'Next Month', value: '₹28.5L', change: 14.9 },
    ],
    actions: ['View Full Dashboard', 'Download Report', 'View AI Insights'],
  },
};

function matchResponse(message) {
  const m = message.toLowerCase();
  if (m.includes('revenue') || m.includes('sales') || m.includes('decline') || m.includes('decrease')) return CANNED_RESPONSES.revenue;
  if (m.includes('product') || m.includes('perform') || m.includes('best') || m.includes('top')) return CANNED_RESPONSES.products;
  if (m.includes('forecast') || m.includes('next month') || m.includes('predict')) return CANNED_RESPONSES.forecast;
  if (m.includes('customer') || m.includes('churn') || m.includes('risk')) return CANNED_RESPONSES.customers;
  if (m.includes('inventory') || m.includes('stock')) return CANNED_RESPONSES.inventory;
  if (m.includes('summary') || m.includes('overview') || m.includes('report')) return CANNED_RESPONSES.summary;
  return {
    content: "I analyzed your business data. Everything looks on track overall — revenue is up 12.4% and customer growth is steady. Could you be more specific about what you'd like to know? For example, ask about revenue, forecasts, inventory, or customers.",
    metrics: [],
    actions: ['View Dashboard', 'View AI Insights'],
  };
}

export const copilotService = {
  async getChatHistory() {
    await delay(400);
    return copilotHistory;
  },

  async sendMessage(message) {
    // Simulate thinking delay (1.2–2.4s)
    await delay(1200 + Math.random() * 1200);
    // Future: return apiClient.post(ENDPOINTS.COPILOT_CHAT, { message });
    const response = matchResponse(message);
    return {
      id: Date.now(),
      role: 'assistant',
      content: response.content,
      metrics: response.metrics,
      actions: response.actions,
      timestamp: new Date().toISOString(),
    };
  },

  async clearHistory() {
    await delay(200);
    return { success: true };
  },
};
