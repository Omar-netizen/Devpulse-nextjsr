const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

let accessToken = null;

export const setAccessToken = (token) => { accessToken = token; };
export const getAccessToken = () => accessToken;

const refreshAccessToken = async () => {
  const res = await fetch(`${BASE_URL}/api/auth/refresh`, {
    method: 'POST',
    credentials: 'include'
  });
  if (!res.ok) throw new Error('Refresh failed');
  const data = await res.json();
  accessToken = data.accessToken;
  return accessToken;
};

const apiFetch = async (endpoint, options = {}, retry = true) => {
  const headers = {
    'Content-Type': 'application/json',
    ...(accessToken && { Authorization: `Bearer ${accessToken}` }),
    ...options.headers
  };

  const res = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    headers,
    credentials: 'include'
  });

  if (res.status === 401 && retry) {
    try {
      await refreshAccessToken();
      return apiFetch(endpoint, options, false);
    } catch {
      accessToken = null;
      window.dispatchEvent(new Event('auth:logout'));
      throw new Error('Session expired');
    }
  }

  return res;
};

export default apiFetch;