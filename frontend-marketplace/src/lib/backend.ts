import 'server-only';
import { API_URL } from './api';
import { getToken } from './session';
import type { ApiResponse } from '@/types/product';

/*
  Llama a la API desde el servidor de Next adjuntando el token de la cookie.
  Nunca lanza: ante un fallo de red devuelve { success: false } con status 0.
*/
export async function apiFetch<T>(
  path: string,
  init: RequestInit = {},
): Promise<{ status: number; body: ApiResponse<T> }> {
  const token = await getToken();
  try {
    const res = await fetch(`${API_URL}${path}`, {
      ...init,
      cache: 'no-store',
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...init.headers,
      },
    });
    const body = (await res.json()) as ApiResponse<T>;
    return { status: res.status, body };
  } catch {
    return {
      status: 0,
      body: { success: false, message: 'No se pudo conectar con el servidor', data: null as T },
    };
  }
}
