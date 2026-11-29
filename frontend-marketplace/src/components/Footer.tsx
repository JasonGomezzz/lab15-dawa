'use client';

// Componente cliente: con cacheComponents, new Date() no puede ejecutarse
// en el prerender del servidor.
export default function Footer() {
  return (
    <footer className="border-t border-line mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row gap-2 justify-between text-sm text-muted">
        <p>© {new Date().getFullYear()} ProductStore. Todos los derechos reservados.</p>
        <p className="font-mono text-xs">Next.js · Express · MySQL</p>
      </div>
    </footer>
  );
}
