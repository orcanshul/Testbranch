const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "/api";

export async function apiFetch<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const token = localStorage.getItem("access_token");

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string>),
  };

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    let errorBody: unknown;
    try {
      errorBody = await response.json();
    } catch {
      errorBody = { detail: response.statusText };
    }
    const error = new Error(
      (errorBody as { detail?: string })?.detail ?? response.statusText
    );
    (error as Error & { status: number; body: unknown }).status = response.status;
    (error as Error & { status: number; body: unknown }).body = errorBody;
    throw error;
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

export async function signIn(
  email: string,
  password: string
): Promise<AuthResponse> {
  const result = await apiFetch<AuthResponse>("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
  localStorage.setItem("access_token", result.access_token);
  return result;
}

export async function signUp(
  email: string,
  password: string
): Promise<AuthResponse> {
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

export async function getSession(): Promise<{
  data: { session: { user: User } | null };
  error: null;
}> {
  try {
    const user = await apiFetch<User>("/auth/me");
    return { data: { session: { user } }, error: null };
  } catch {
    return { data: { session: null }, error: null };
  }
}