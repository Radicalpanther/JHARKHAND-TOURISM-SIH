async function request(path, options = {}) {
  try {
    const res = await fetch(path, {
      headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
      ...options,
    });
    if (!res.ok) throw new Error(`Request failed: ${res.status}`);
    return await res.json();
  } catch {
    return null;
  }
}

export async function getDistricts() {
  const data = await request('/api/districts');
  return data?.districts ?? null;
}

export async function getDistrict(slug) {
  const data = await request(`/api/districts/${slug}`);
  return data?.district ?? null;
}

export async function searchCatalog(q) {
  const data = await request(`/api/search?q=${encodeURIComponent(q || '')}`);
  return data ?? { districts: [], eco: [], cultural: [] };
}

export async function getEco(category) {
  const suffix = category ? `?category=${encodeURIComponent(category)}` : '';
  const data = await request(`/api/eco${suffix}`);
  return data?.items ?? null;
}

export async function getCultural(category) {
  const suffix = category ? `?category=${encodeURIComponent(category)}` : '';
  const data = await request(`/api/cultural${suffix}`);
  return data?.items ?? null;
}

export async function submitPledge(payload) {
  return request('/api/pledge', { method: 'POST', body: JSON.stringify(payload) });
}

export async function submitBooking(payload) {
  return request('/api/bookings', { method: 'POST', body: JSON.stringify(payload) });
}
