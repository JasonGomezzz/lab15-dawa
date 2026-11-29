import Link from 'next/link';
import { Suspense } from 'react';
import { Product, ApiResponse } from '@/types/product';
import { API_URL } from '@/lib/api';
import { formatPrice, padId } from '@/lib/format';

async function getProducts(): Promise<Product[] | null> {
  try {
    const res = await fetch(`${API_URL}/products`, {
      cache: 'no-store',
    });

    if (!res.ok) return null;

    const data: ApiResponse<Product[]> = await res.json();
    return data.success ? data.data : null;
  } catch (error) {
    console.error('Error fetching products:', error);
    return null;
  }
}

async function ProductGrid() {
  const products = await getProducts();

  if (products === null) {
    return (
      <div className="border border-accent/40 bg-surface px-6 py-10">
        <p className="font-display tracking-tight text-2xl">No pudimos cargar el catálogo.</p>
        <p className="mt-1 text-sm text-muted">
          Revisa que el backend esté corriendo en <code className="font-mono">{API_URL}</code>.
        </p>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="text-center py-16 bg-surface border border-line">
        <p className="font-display tracking-tight text-2xl">No hay productos disponibles</p>
        <Link href="/admin" className="mt-2 inline-block text-sm text-muted underline underline-offset-4 hover:text-ink">
          Agregar el primero desde Admin
        </Link>
      </div>
    );
  }

  return (
    <>
      <p className="mb-4 font-mono text-xs uppercase tracking-widest text-muted">
        {products.length} {products.length === 1 ? 'artículo' : 'artículos'}
      </p>
      {/* Cuadrícula "pliego": las celdas comparten borde, como un catálogo impreso */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-line border border-line">
        {products.map((product) => (
          <Link
            key={product.id}
            href={`/products/${product.id}`}
            className="group flex flex-col bg-surface p-6 min-h-56 transition-colors hover:bg-white"
          >
            <div className="flex items-center justify-between font-mono text-xs text-muted">
              <span>N.º {padId(product.id)}</span>
              <span
                aria-hidden
                className="text-accent opacity-0 -translate-x-1 transition-all group-hover:opacity-100 group-hover:translate-x-0"
              >
                Ver →
              </span>
            </div>

            <h2 className="mt-6 font-display tracking-tight text-[1.7rem] leading-tight text-ink">
              {product.nombre}
            </h2>

            {product.descripcion && (
              <p className="mt-2 text-sm text-muted line-clamp-2">{product.descripcion}</p>
            )}

            <p className="mt-auto pt-6 font-mono text-lg text-ink tabular-nums">
              {formatPrice(product.precio)}
            </p>
          </Link>
        ))}
      </div>
    </>
  );
}

function GridSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-line border border-line mt-8">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="bg-surface p-6 min-h-56 animate-pulse">
          <div className="h-3 w-12 bg-line" />
          <div className="mt-7 h-6 w-3/4 bg-line" />
          <div className="mt-3 h-3 w-full bg-line/70" />
          <div className="mt-16 h-4 w-24 bg-line" />
        </div>
      ))}
    </div>
  );
}

export default function HomePage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <header className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between border-b border-ink pb-6">
        <h1 className="font-display tracking-tight text-6xl sm:text-7xl leading-none text-ink">Productos</h1>
        <p className="max-w-xs text-sm text-muted sm:text-right">
          Tecnología y accesorios. Precios en soles; toca un producto para ver su ficha.
        </p>
      </header>

      <Suspense fallback={<GridSkeleton />}>
        <ProductGrid />
      </Suspense>
    </div>
  );
}
