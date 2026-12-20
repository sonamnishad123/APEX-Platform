// frontend/js/api.js
const API_CONFIG = {
  BASE_URL: 'http://localhost:5000/api',
  USE_MOCK: true
};

async function apiRequest(endpoint, options = {}) {
  try {
    const res = await fetch(`${API_CONFIG.BASE_URL}${endpoint}`, options);
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error || `Request failed (${res.status})`);
    }
    return await res.json();
  } catch (err) {
    console.error(`[API Error] ${endpoint}:`, err.message);
    throw err;
  }
}