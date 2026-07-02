const BASE_URL = (import.meta.env.VITE_API_BASE_URL as string | undefined) ?? "/api";

function getToken(): string | null {
  return localStorage.getItem("access_token");
}

export async function apiFetch<T>(path: string, init: RequestInit = {}): Promise<T> {
  const token = getToken();
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(init.headers as Record<string, string> | undefined),
  };
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }
  const response = await fetch(`${BASE_URL}${path}`, { ...init, headers });
  if (!response.ok) {
    let errorBody: unknown;
    try {
      errorBody = await response.json();
    } catch {
      errorBody = { detail: response.statusText };
    }
    throw errorBody;
  }
  return response.json() as Promise<T>;
}

export interface User {
  id: string;
  email: string;
  [key: string]: unknown;
}

export interface AuthResponse {
  access_token: string;
  user: User;
}

export async function signIn(email: string, password: string): Promise<AuthResponse> {
  const result = await apiFetch<AuthResponse>("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
  localStorage.setItem("access_token", result.access_token);
  return result;
}

export async function signUp(email: string, password: string): Promise<AuthResponse> {
  const result = await apiFetch<AuthResponse>("/auth/register", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
  localStorage.setItem("access_token", result.access_token);
  return result;
}

export function signOut(): void {
  localStorage.removeItem("access_token");
}

export async function getSession(): Promise<{ data: { session: { user: User } | null } }> {
  const token = getToken();
  if (!token) {
    return { data: { session: null } };
  }
  try {
    const user = await apiFetch<User>("/auth/me");
    return { data: { session: { user } } };
  } catch {
    return { data: { session: null } };
  }
}