import { NextResponse, type NextRequest } from 'next/server';
import { SESSION_COOKIE, verifySession } from '@/lib/jwt';

/*
  Matriz de acceso:
    sin sesión → solo /login y /register
    CUSTOMER   → /, /products/[id]
    ADMIN      → /, /products/[id], /admin
  La API vuelve a validar el rol en cada petición; esto solo protege las páginas.
*/
const AUTH_PAGES = ['/login', '/register'];

export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const token = request.cookies.get(SESSION_COOKIE)?.value;
  const user = await verifySession(token);
  const isAuthPage = AUTH_PAGES.includes(pathname);

  if (!user) {
    if (isAuthPage) return NextResponse.next();

    const url = new URL('/login', request.url);
    if (pathname !== '/') url.searchParams.set('next', pathname + search);
    const res = NextResponse.redirect(url);
    // Token vencido o adulterado: se descarta
    if (token) res.cookies.delete(SESSION_COOKIE);
    return res;
  }

  if (isAuthPage) {
    return NextResponse.redirect(new URL('/', request.url));
  }

  if (pathname.startsWith('/admin') && user.role !== 'ADMIN') {
    return NextResponse.redirect(new URL('/?acceso=denegado', request.url));
  }

  return NextResponse.next();
}

export const config = {
  // Todo excepto archivos estáticos e internos de Next
  matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\.(?:png|jpg|jpeg|svg|webp|ico)$).*)'],
};
