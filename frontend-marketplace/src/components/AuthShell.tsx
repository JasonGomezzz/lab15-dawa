import Link from 'next/link';

// Marco compartido de login y registro: panel de marca + formulario
export default function AuthShell({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  footer: React.ReactNode;
}) {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="grid gap-px bg-line border border-line md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <aside className="bg-ink text-paper p-8 sm:p-10 flex flex-col justify-between min-h-60">
          <Link href="/" className="flex items-baseline gap-2">
            <span aria-hidden className="size-2.5 bg-accent" />
            <span className="font-display tracking-tight text-2xl">ProductStore</span>
          </Link>
          <p className="font-display tracking-tight text-4xl leading-tight mt-10">
            Tecnología y accesorios,
            <br />
            <em className="text-paper/70">sin vueltas.</em>
          </p>
          <p className="font-mono text-xs uppercase tracking-widest text-paper/50 mt-8">
            Catálogo · Lab 15
          </p>
        </aside>

        <section className="bg-surface p-8 sm:p-10">
          <h1 className="font-display tracking-tight text-4xl text-ink">{title}</h1>
          <p className="mt-1 text-sm text-muted">{subtitle}</p>
          <div className="mt-8">{children}</div>
          <div className="mt-8 pt-6 border-t border-line text-sm text-muted">{footer}</div>
        </section>
      </div>
    </div>
  );
}
