'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { navLinks as links, navLinkClass as linkClass } from '@/lib/nav';

export default function NavLinks() {
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' || pathname.startsWith('/products') : pathname.startsWith(href);

  return (
    <>
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          aria-current={isActive(link.href) ? 'page' : undefined}
          className={linkClass}
        >
          {link.label}
        </Link>
      ))}
    </>
  );
}
