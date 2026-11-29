import { jwtVerify } from 'jose';
import type { SessionUser } from '@/types/auth';

export const SESSION_COOKIE = 'ps_session';
export const SESSION_MAX_AGE = 60 * 60 * 8; // 8 h, igual que JWT_EXPIRES_IN del backend

const secret = new TextEncoder().encode(process.env.JWT_SECRET);

// Verifica firma y expiración del token emitido por el backend
export async function verifySession(token?: string): Promise<SessionUser | null> {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret, { algorithms: ['HS256'] });
    if (payload.role !== 'ADMIN' && payload.role !== 'CUSTOMER') return null;
    return {
      id: Number(payload.sub),
      nombre: String(payload.nombre),
      email: String(payload.email),
      role: payload.role,
    };
  } catch {
    return null;
  }
}
