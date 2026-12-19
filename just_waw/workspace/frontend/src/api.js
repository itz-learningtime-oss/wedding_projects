const headers = { "Content-Type": "application/json" };

async function req(path, options = {}) {
  const res = await fetch(path, options);
  if (!res.ok) {
    let detail = "Request failed";
    try {
      const data = await res.json();
      detail = data.detail || detail;
    } catch {
      detail = await res.text();
    }
    throw new Error(detail);
  }
  return res.json();
}

export const api = {
  health: () => req("/api/health"),
  login: (email, password) =>
    req("/api/auth/login", { method: "POST", headers, body: JSON.stringify({ email, password }) }),
  wedding: (slug) => req(`/api/weddings/${slug}`),
  updateWedding: (slug, body) =>
    req(`/api/weddings/${slug}`, { method: "PATCH", headers, body: JSON.stringify(body) }),
  stats: (slug) => req(`/api/weddings/${slug}/stats`),
  events: (slug) => req(`/api/weddings/${slug}/events`),
  createEvent: (slug, body) =>
    req(`/api/weddings/${slug}/events`, { method: "POST", headers, body: JSON.stringify(body) }),
  guests: (slug) => req(`/api/weddings/${slug}/guests`),
  addParty: (slug, body) =>
    req(`/api/weddings/${slug}/guests`, { method: "POST", headers, body: JSON.stringify(body) }),
  rsvpSearch: (body) => req("/api/rsvp/search", { method: "POST", headers, body: JSON.stringify(body) }),
  rsvpSubmit: (body) => req("/api/rsvp/submit", { method: "POST", headers, body: JSON.stringify(body) }),
  photos: (slug, q = "") => req(`/api/weddings/${slug}/photos${q}`),
  uploadPhotos: (slug, form) => req(`/api/weddings/${slug}/photos`, { method: "POST", body: form }),
  recaption: (id, style) =>
    req(`/api/photos/${id}/caption`, { method: "POST", headers, body: JSON.stringify({ photo_id: id, style }) }),
  react: (id, emoji, guest_name) =>
    req(`/api/photos/${id}/react`, { method: "POST", headers, body: JSON.stringify({ emoji, guest_name }) }),
  moderate: (id, body) => req(`/api/photos/${id}`, { method: "PATCH", headers, body: JSON.stringify(body) }),
  clusters: (slug) => req(`/api/weddings/${slug}/clusters`),
  albums: (slug) => req(`/api/weddings/${slug}/albums`),
  flipbook: (id) => req(`/api/albums/${id}/flipbook`),
  registry: (slug) => req(`/api/weddings/${slug}/registry`),
  contribute: (slug, body) =>
    req(`/api/weddings/${slug}/registry/contribute`, { method: "POST", headers, body: JSON.stringify(body) }),
  campaigns: (slug) => req(`/api/weddings/${slug}/campaigns`),
  sendCampaign: (slug, body) =>
    req(`/api/weddings/${slug}/campaigns/send`, { method: "POST", headers, body: JSON.stringify(body) }),
  notifications: (slug) => req(`/api/weddings/${slug}/notifications`),
  printOrders: (slug) => req(`/api/weddings/${slug}/print-orders`),
  createPrintOrder: (slug, body) =>
    req(`/api/weddings/${slug}/print-orders`, { method: "POST", headers, body: JSON.stringify(body) }),
  curate: (slug, style) => req(`/api/ai/curate/${slug}?style=${style}`),
};
