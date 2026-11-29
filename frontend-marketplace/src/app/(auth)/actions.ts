'use server';

import { redirect } from 'next/navigation';
import { API_URL } from '@/lib/api';
import { clearSession, setSession } from '@/lib/session';
import type { FormState, SessionUser } from '@/types/auth';
import type { ApiResponse } from '@/types/product';

type AuthData = { token: string; user: SessionUser };

// Solo rutas internas: evita redirecciones abiertas tipo ?next=https://otro-sitio
function safeNext(value: FormDataEntryValue | null) {
  const next = typeof value === 'string' ? value : '';
  return next.startsWith('/') && !next.startsWith('//') ? next : '/';
}

async function postAuth(path: string, payload: object) {
  try {
    const res = await fetch(`${API_URL}/auth/${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      cache: 'no-store',
    });
    return (await res.json()) as ApiResponse<AuthData | null>;
  } catch {
    return { success: false, message: 'No se pudo conectar con el servidor', data: null };
  }
}

export async function login(_prev: FormState, formData: FormData): Promise<FormState> {
  const email = String(formData.get('email') ?? '').trim();
  const password = String(formData.get('password') ?? '');

  const result = await postAuth('login', { email, password });
  if (!result.success || !result.data) {
    return { error: result.message, fields: { email } };
  }

  await setSession(result.data.token);
  const next = safeNext(formData.get('next'));
  // Un cliente que intentaba entrar a /admin vuelve al catálogo
  redirect(result.data.user.role !== 'ADMIN' && next.startsWith('/admin') ? '/' : next);
}

export async function register(_prev: FormState, formData: FormData): Promise<FormState> {
  const nombre = String(formData.get('nombre') ?? '').trim();
  const email = String(formData.get('email') ?? '').trim();
  const password = String(formData.get('password') ?? '');
  const confirm = String(formData.get('confirm') ?? '');

  if (password !== confirm) {
    return { error: 'Las contraseñas no coinciden', fields: { nombre, email } };
  }

  const result = await postAuth('register', { nombre, email, password });
  if (!result.success || !result.data) {
    return { error: result.message, fields: { nombre, email } };
  }

  await setSession(result.data.token);
  redirect('/');
}

export async function logout() {
  await clearSession();
  redirect('/login');
}
