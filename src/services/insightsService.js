// KIROVA.AI — AI Insights Service
import { aiInsights } from '../data/demo';

function delay(ms = 700) { return new Promise(res => setTimeout(res, ms)); }

export const insightsService = {
  async getInsights({ type = null, severity = null } = {}) {
    await delay(800);
    let results = [...aiInsights];
    if (type)     results = results.filter(i => i.type === type);
    if (severity) results = results.filter(i => i.severity === severity);
    return results;
  },

  async getInsightById(id) {
    await delay(400);
    return aiInsights.find(i => i.id === id) || null;
  },

  async triggerAnalysis() {
    await delay(2000);
    return { message: 'Analysis complete. 5 insights generated.', count: 5 };
  },
};
