import { reqDemo } from './demo/api';

const BASE = import.meta.env.VITE_API_URL || '/api';

async function reqHttp(method, path, body) {
  const token = localStorage.getItem('token');
  const res = await fetch(BASE + path, {
    method,
    headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = res.status === 204 ? null : await res.json().catch(() => ({}));
  if (res.status === 401 && !path.startsWith('/auth')) {
    localStorage.removeItem('token');
    location.href = '/login';
  }
  if (!res.ok) throw new Error(data?.erro || 'Não foi possível concluir a ação. Tente novamente.');
  return data;
}

const req = import.meta.env.MODE === 'demo' ? reqDemo : reqHttp;

export const api = {
  get: (p) => req('GET', p),
  post: (p, b) => req('POST', p, b),
  put: (p, b) => req('PUT', p, b),
  del: (p) => req('DELETE', p),
};
