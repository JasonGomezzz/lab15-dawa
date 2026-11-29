'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { navLinks, navLinkClass } from '@/lib/nav';

export default function NavLinks({ isAdmin }: { isAdmin: boolean }) {
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' || pathname.startsWith('/products') : pathname.startsWith(href);

  return (
    <>
      {navLinks
        .filter((link) => isAdmin || !link.adminOnly)
        .map((link) => (
          <Link
            key={link.href}
            href={link.href}
            aria-current={isActive(link.href) ? 'page' : undefined}
            className={navLinkClass}
          >
            {link.label}
          </Link>
        ))}
    </>
  );
}
