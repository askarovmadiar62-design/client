function apiUrl(path) {
  const base = String(import.meta?.env?.VITE_API_BASE ?? "").trim();
  if (!base) return path;
  return `${base.replace(/\/+$/, "")}${path}`;
}

export async function apiSearch(query) {
  const res = await fetch(apiUrl("/api/search"), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data?.error || "search failed");
  return data;
}

export async function apiLowPrices(query, limit = 10) {
  const res = await fetch(apiUrl("/api/low-prices"), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query, limit }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data?.error || "low-prices failed");
  return data;
}

export async function apiAssistantCompare(message) {
  const res = await fetch(apiUrl("/api/assistant/compare"), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data?.error || "assistant compare failed");
  return data;
}

export async function apiAssistantWb(message) {
  const res = await fetch(apiUrl("/api/assistant/wb"), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data?.error || "assistant wb failed");
  return data;
}

export async function apiAssistantWbSmart(message) {
  const res = await fetch(apiUrl("/api/assistant/wb-smart"), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data?.error || "assistant wb-smart failed");
  return data;
}

export async function apiAssistantWeb(message) {
  const res = await fetch(apiUrl("/api/assistant/web"), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data?.error || "assistant web failed");
  return data;
}

export async function apiAssistantWebProduct(message) {
  const res = await fetch(apiUrl("/api/assistant/web-product"), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data?.error || "assistant web-product failed");
  return data;
}

export async function apiAssistantShops(message) {
  const res = await fetch(apiUrl("/api/assistant/shops"), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data?.error || "assistant shops failed");
  return data;
}

export async function apiTrack(payload) {
  const res = await fetch(apiUrl("/api/track"), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data?.error || "track failed");
  return data;
}

export async function apiHistory(trackId) {
  const res = await fetch(apiUrl(`/api/track/${trackId}/history`));
  const data = await res.json();
  if (!res.ok) throw new Error(data?.error || "history failed");
  return data;
}
