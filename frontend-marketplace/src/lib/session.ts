import 'server-only';
import { cookies } from 'next/headers';
import { SESSION_COOKIE, SESSION_MAX_AGE, verifySession } from './jwt';

export async function getToken() {
  return (await cookies()).get(SESSION_COOKIE)?.value;
}

export async function getSession() {
  return verifySession(await getToken());
}

// El token vive en una cookie httpOnly: el JavaScript del navegador no puede leerlo
export async function setSession(token: string) {
  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: SESSION_MAX_AGE,
  });
}

export async function clearSession() {
  (await cookies()).delete(SESSION_COOKIE);
}
