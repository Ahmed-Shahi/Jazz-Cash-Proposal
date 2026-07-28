import {
  HERO_DATA,
  AWARDS_DATA,
  ABOUT_DATA,
  PRODUCTS_DATA,
  FINANCIALS_DATA,
  IMPACT_DATA,
  GOVERNANCE_DATA,
  CONTACT_DATA,
  CHATBOT_KNOWLEDGE
} from '../data/jazzcashData';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '';
const USE_MOCK_API = import.meta.env.VITE_USE_MOCK_API !== 'false';

/**
 * Generic API helper method to handle live REST API or mock fallback
 */
async function fetchEndpoint(endpointPath, fallbackData) {
  if (!USE_MOCK_API && API_BASE_URL) {
    try {
      const response = await fetch(`${API_BASE_URL}${endpointPath}`);
      if (!response.ok) {
        throw new Error(`API Error: ${response.statusText}`);
      }
      return await response.json();
    } catch (error) {
      console.warn(`[JazzCash API] Failed to fetch ${endpointPath}, falling back to local dataset`, error);
      return fallbackData;
    }
  }

  // Simulate network latency for mock response
  await new Promise(resolve => setTimeout(resolve, 150));
  return fallbackData;
}

export const apiService = {
  getHeroData: () => fetchEndpoint('/api/hero', HERO_DATA),
  getAwardsData: () => fetchEndpoint('/api/awards', AWARDS_DATA),
  getAboutData: () => fetchEndpoint('/api/about', ABOUT_DATA),
  getProductsData: () => fetchEndpoint('/api/products', PRODUCTS_DATA),
  getFinancialsData: () => fetchEndpoint('/api/financials', FINANCIALS_DATA),
  getImpactData: () => fetchEndpoint('/api/impact', IMPACT_DATA),
  getGovernanceData: () => fetchEndpoint('/api/governance', GOVERNANCE_DATA),
  getContactData: () => fetchEndpoint('/api/contact-info', CONTACT_DATA),

  submitContactForm: async (formData) => {
    if (!USE_MOCK_API && API_BASE_URL) {
      const response = await fetch(`${API_BASE_URL}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      return await response.json();
    }
    await new Promise(resolve => setTimeout(resolve, 400));
    return { success: true, message: 'Message submitted successfully' };
  },

  sendChatMessage: async (userQuery) => {
    if (!USE_MOCK_API && API_BASE_URL) {
      const response = await fetch(`${API_BASE_URL}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userQuery })
      });
      const data = await response.json();
      return data.reply;
    }

    await new Promise(resolve => setTimeout(resolve, 350));
    const normalized = userQuery.toLowerCase().trim();
    
    for (const [key, val] of Object.entries(CHATBOT_KNOWLEDGE.answers)) {
      if (normalized.includes(key)) {
        return val;
      }
    }
    return CHATBOT_KNOWLEDGE.answers.default;
  }
};
