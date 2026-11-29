import Link from 'next/link';
import { Suspense } from 'react';
import NavLinks from './NavLinks';
import { navLinks as links, navLinkClass as linkClass } from '@/lib/nav';

export default function Navbar() {
  return (
    <nav className="border-b border-line bg-paper/90 backdrop-blur-sm sticky top-0 z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link href="/" className="flex items-baseline gap-2 text-ink">
            <span aria-hidden className="size-2.5 bg-accent translate-y-[-2px]" />
            <span className="font-display tracking-tight text-2xl tracking-tight">ProductStore</span>
          </Link>
          <div className="flex gap-1 text-sm">
            {/* usePathname es dinámico: mientras resuelve, se muestran los enlaces sin estado activo */}
            <Suspense
              fallback={links.map((link) => (
                <Link key={link.href} href={link.href} className={linkClass}>
                  {link.label}
                </Link>
              ))}
            >
              <NavLinks />
            </Suspense>
          </div>
        </div>
      </div>
    </nav>
  );
}
