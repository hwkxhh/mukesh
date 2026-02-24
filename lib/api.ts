const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';

function getToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('nepal_token');
}

async function apiFetch(path: string, options: RequestInit = {}) {
  const token = getToken();
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {}),
  };
  const res = await fetch(`${API_BASE}${path}`, { ...options, headers });
  const json = await res.json();
  if (!json.success) throw new Error(json.error || 'API error');
  return json.data;
}

export const authAPI = {
  register: (body: object) => apiFetch('/api/auth/register', { method: 'POST', body: JSON.stringify(body) }),
  login:    (body: object) => apiFetch('/api/auth/login',    { method: 'POST', body: JSON.stringify(body) }),
  logout:   ()             => apiFetch('/api/auth/logout',   { method: 'POST' }),
};

export const destinationsAPI = {
  getAll:  (search?: string) => apiFetch(`/api/destinations${search ? `?search=${encodeURIComponent(search)}` : ''}`),
  getById: (id: number)      => apiFetch(`/api/destinations/${id}`),
};

export const aiAPI = {
  recommend:         (body: object) => apiFetch('/api/recommend',      { method: 'POST', body: JSON.stringify(body) }),
  predictBudget:     (body: object) => apiFetch('/api/budget/predict', { method: 'POST', body: JSON.stringify(body) }),
  generateItinerary: (body: object) => apiFetch('/api/itinerary',      { method: 'POST', body: JSON.stringify(body) }),
  assignCluster:     (body: object) => apiFetch('/api/cluster',        { method: 'POST', body: JSON.stringify(body) }),
};

export const userAPI = {
  getItineraries: () => apiFetch('/api/itinerary'),
  addReview: (body: object) => apiFetch('/api/reviews', { method: 'POST', body: JSON.stringify(body) }),
};
