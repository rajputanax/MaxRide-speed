const BASE_URL = 'http://localhost:5000/api';

const request = async (url, method, body) => {
    const res = await fetch(`${BASE_URL}${url}`, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: body ? JSON.stringify(body) : undefined,
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Something went wrong');
    return data;
};

// ── User Auth ──────────────────────────────────
export const registerUser = (body) => request('/user/register', 'POST', body);
export const loginUser = (body) => request('/user/login', 'POST', body);

// ── Driver Auth ────────────────────────────────
export const registerDriver = (body) => request('/driver/register', 'POST', body);
export const loginDriver = (body) => request('/driver/login', 'POST', body);

// ── Admin Auth ─────────────────────────────────
export const registerAdmin = (body) => request('/admin/register', 'POST', body);
export const loginAdmin = (body) => request('/admin/login', 'POST', body);
