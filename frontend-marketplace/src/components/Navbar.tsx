import Link from 'next/link';
import { Suspense } from 'react';
import { getSession } from '@/lib/session';
import { logout } from '@/app/(auth)/actions';
import NavLinks from './NavLinks';

// Lee la cookie de sesión: por eso va dentro de <Suspense>
async function NavSession() {
  const user = await getSession();

  if (!user) {
    return (
      <Link href="/login" className="px-3 py-1.5 text-muted hover:text-ink transition-colors">
        Ingresar
      </Link>
    );
  }

  const initials = user.nombre
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <>
      <NavLinks isAdmin={user.role === 'ADMIN'} />
      <span aria-hidden className="mx-2 h-5 w-px bg-line" />
      <div className="flex items-center gap-2.5">
        <span
          aria-hidden
          className="grid size-8 place-items-center bg-ink text-paper font-mono text-[11px]"
        >
          {initials}
        </span>
        <div className="hidden sm:block leading-tight">
          <p className="text-ink text-sm">{user.nombre}</p>
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted">
            {user.role === 'ADMIN' ? 'Administrador' : 'Cliente'}
          </p>
        </div>
        <form action={logout}>
          <button
            type="submit"
            className="ml-1 px-3 py-1.5 text-muted hover:text-accent transition-colors"
          >
            Salir
          </button>
        </form>
      </div>
    </>
  );
}

export default function Navbar() {
  return (
    <nav className="border-b border-line bg-paper/90 backdrop-blur-sm sticky top-0 z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link href="/" className="flex items-baseline gap-2 text-ink">
            <span aria-hidden className="size-2.5 bg-accent translate-y-[-2px]" />
            <span className="font-display tracking-tight text-2xl">ProductStore</span>
          </Link>
          <div className="flex items-center gap-1 text-sm">
            <Suspense fallback={<span className="h-8 w-40 animate-pulse bg-line/60" />}>
              <NavSession />
            </Suspense>
          </div>
        </div>
      </div>
    </nav>
  );
}
