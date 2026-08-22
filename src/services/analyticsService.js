// KIROVA.AI — Analytics Service
// Future: Connect to backend analytics API

import { kpiData, revenueData, salesByCategory, salesByRegion, topProducts, customerSegments } from '../data/demo';

function delay(ms = 600) {
  return new Promise(res => setTimeout(res, ms));
}

export const analyticsService = {
  async getOverview() {
    await delay(700);
    return { kpis: kpiData };
  },

  async getRevenueSeries(period = '30d') {
    await delay(500);
    return revenueData[period] || revenueData['30d'];
  },

  async getSalesByCategory() {
    await delay(400);
    return salesByCategory;
  },

  async getSalesByRegion() {
    await delay(400);
    return salesByRegion;
  },

  async getTopProducts({ limit = 10, sort = 'revenue' } = {}) {
    await delay(500);
    return topProducts.slice(0, limit);
  },

  async getCustomerSegments() {
    await delay(400);
    return customerSegments;
  },

  async getConversionData(period = '30d') {
    await delay(500);
    // Generate mock conversion funnel data
    return {
      sessions: 48200,
      productViews: 22400,
      addToCart: 8100,
      checkout: 4900,
      purchased: 3842,
    };
  },
};
