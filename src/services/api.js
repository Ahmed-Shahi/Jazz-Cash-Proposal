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

  /**
   * Sends a question to the RAG backend and resolves with the full answer.
   *
   * The backend streams its reply as newline-delimited JSON, so the body is read
   * incrementally instead of with response.json(). Pass `onDelta` to receive each
   * piece of text as it arrives; the mock path calls it once with the whole reply
   * so callers can use a single code path either way.
   */
  sendChatMessage: async (userQuery, { sessionId = 'default', onDelta } = {}) => {
    if (!USE_MOCK_API && API_BASE_URL) {
      const response = await fetch(`${API_BASE_URL}/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: userQuery, session_id: sessionId })
      });

      if (!response.ok || !response.body) {
        throw new Error(`API Error: ${response.status} ${response.statusText}`);
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';
      let answer = '';

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });

        // One JSON event per line. Keep any trailing partial line buffered until
        // the rest of it arrives in a later chunk.
        const lines = buffer.split('\n');
        buffer = lines.pop();

        for (const line of lines) {
          if (!line.trim()) continue;

          let event;
          try {
            event = JSON.parse(line);
          } catch {
            continue;
          }

          if (event.type === 'delta' && event.text) {
            answer += event.text;
            if (onDelta) onDelta(event.text);
          }
        }
      }

      return answer;
    }

    await new Promise(resolve => setTimeout(resolve, 350));
    const normalized = userQuery.toLowerCase().trim();

    let reply = CHATBOT_KNOWLEDGE.answers.default;
    for (const [key, val] of Object.entries(CHATBOT_KNOWLEDGE.answers)) {
      if (normalized.includes(key)) {
        reply = val;
        break;
      }
    }

    if (onDelta) onDelta(reply);
    return reply;
  }
};
