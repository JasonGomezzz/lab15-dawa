'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const links = [
  { href: '/', label: 'Productos' },
  { href: '/admin', label: 'Admin' },
];

export default function Navbar() {
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' || pathname.startsWith('/products') : pathname.startsWith(href);

  return (
    <nav className="border-b border-line bg-paper/90 backdrop-blur-sm sticky top-0 z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link href="/" className="flex items-baseline gap-2 text-ink">
            <span aria-hidden className="size-2.5 bg-accent translate-y-[-2px]" />
            <span className="font-display text-2xl tracking-tight">ProductStore</span>
          </Link>
          <div className="flex gap-1 text-sm">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive(link.href) ? 'page' : undefined}
                className="px-3 py-1.5 text-muted hover:text-ink transition-colors aria-[current=page]:text-ink aria-[current=page]:bg-ink/[0.06]"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
