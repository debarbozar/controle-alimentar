// Em produção com Nginx/Docker, /api é proxiado para o backend FastAPI.
// Em dev local sem proxy, aponta para http://localhost:8000/api.
const API_BASE = window.API_BASE || (
  window.location.hostname === "localhost" && window.location.port !== "80" && window.location.port !== ""
    ? `${window.location.protocol}//${window.location.hostname}:8000/api`
    : "/api"
);

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    ...options,
  });
  if (!res.ok) throw new Error(`API ${res.status}: ${path}`);
  if (res.status === 204) return null;
  return res.json();
}

export const api = {
  getMeta: () => request("/meta"),
  getMenu: (params = {}) => {
    const qs = new URLSearchParams(Object.entries(params).filter(([, v]) => v !== undefined && v !== null && v !== ""));
    return request(`/menu${qs.toString() ? `?${qs}` : ""}`);
  },
  getFruits: () => request("/fruits"),
  getGuidelines: () => request("/guidelines"),
  getSupplements: () => request("/supplements"),
  getDayLog: (date) => request(`/logs/${date}`),
  saveDayLog: (date, payload) => request(`/logs/${date}`, { method: "PUT", body: JSON.stringify(payload) }),
  getMonthLogs: (year, month) => request(`/logs/month/${year}/${month}`),
  getPlanner: () => request("/planner"),
  savePlanner: (payload) => request("/planner", { method: "PUT", body: JSON.stringify(payload) }),
  getShopping: () => request("/shopping"),
  addShoppingItem: (sector, item) => request("/shopping", { method: "POST", body: JSON.stringify({ sector, item }) }),
  toggleShoppingItem: (id, status) => request(`/shopping/${id}`, { method: "PATCH", body: JSON.stringify({ status }) }),
  resetShoppingBuy: () => request("/shopping/reset-buy", { method: "POST" }),
};
