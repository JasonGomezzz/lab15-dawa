import { cacheLife } from 'next/cache';

// Con cacheComponents, new Date() no puede leerse en el prerender:
// el año se calcula en una función cacheada que se renueva cada día.
async function getCurrentYear() {
  'use cache';
  cacheLife('days');
  return new Date().getFullYear();
}

export default async function Footer() {
  const year = await getCurrentYear();

  return (
    <footer className="border-t border-line mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row gap-2 justify-between text-sm text-muted">
        <p>© {year} ProductStore. Todos los derechos reservados.</p>
        <p className="font-mono text-xs">Next.js · Express · MySQL</p>
      </div>
    </footer>
  );
}
