export const API_BASE = import.meta.env.VITE_API_URL || '/api';

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  const payload = await res.json().catch(() => ({}));
  if (!res.ok || payload.success === false) {
    throw new Error(payload.message || `Gagal terhubung ke server (${res.status}).`);
  }
  return payload.data;
}

export const api = {
  checkHealth: () => request('/health'),
  getQuizQuestions: (category = 'semua', limit = 20) =>
    request(`/quiz/questions?category=${encodeURIComponent(category)}&limit=${limit}`),
  checkQuizAnswer: (questionId, selectedKey) =>
    request('/quiz/check-answer', {
      method: 'POST',
      body: JSON.stringify({ questionId, selectedKey }),
    }),
  submitQuiz: (payload) =>
    request('/quiz/submit', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  getQuizResults: (limit = 10) => request(`/quiz/results?limit=${limit}`),
  clearQuizResults: () =>
    request('/quiz/results?confirm=true', {
      method: 'DELETE',
    }),
  logExperiment: (payload) =>
    request('/experiments/log', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  getExperimentHistory: (limit = 12) => request(`/experiments/history?limit=${limit}`),
};
