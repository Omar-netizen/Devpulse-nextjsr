const BASE_URL = process.env.NEXT_PUBLIC_API_URL || '';

let accessToken: string | null = null;

export const setAccessToken = (token: string | null) => { accessToken = token; };
export const getAccessToken = () => accessToken;

const refreshAccessToken = async (): Promise<string> => {
  const res = await fetch(`${BASE_URL}/api/auth/refresh`, {
    method: 'POST',
    credentials: 'include'
  });
  if (!res.ok) throw new Error('Refresh failed');
  const data = await res.json();
  accessToken = data.accessToken;
  return accessToken as string;
};

const apiFetch = async (endpoint: string, options: RequestInit = {}, retry: boolean = true): Promise<Response> => {
  const headers: HeadersInit = {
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
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new Event('auth:logout'));
      }
      throw new Error('Session expired');
    }
  }

  return res;
};

export default apiFetch;