import Link from 'next/link';

export default function ProductNotFound() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="border border-line bg-surface px-8 py-14 text-center">
      <p className="font-mono text-xs uppercase tracking-widest text-accent">Error 404</p>
      <h1 className="mt-3 font-display tracking-tight text-4xl">Este producto no existe</h1>
      <p className="mt-2 text-sm text-muted">Puede que lo hayan eliminado desde el panel de administración.</p>
      <Link href="/" className="mt-6 inline-block bg-ink text-paper px-5 py-2.5 text-sm hover:bg-ink/85">
        Ver el catálogo
      </Link>
      </div>
    </div>
  );
}
