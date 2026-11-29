import Link from 'next/link';
import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { Product, ApiResponse } from '@/types/product';
import { API_URL } from '@/lib/api';
import { formatDate, formatPrice, padId } from '@/lib/format';

async function getProduct(id: string): Promise<Product | null> {
  try {
    const res = await fetch(`${API_URL}/products/${id}`, {
      cache: 'no-store',
    });

    if (!res.ok) return null;

    const data: ApiResponse<Product> = await res.json();
    return data.success ? data.data : null;
  } catch (error) {
    console.error('Error fetching product:', error);
    return null;
  }
}

async function ProductDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = await getProduct(id);

  if (!product) {
    notFound();
  }

  return (
    <article className="grid gap-px bg-line border border-line lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      {/* Placa con el número de catálogo (la imagen llega con ImageUrl en la TAREA) */}
      <div className="relative bg-ink text-paper p-8 min-h-72 flex flex-col justify-between">
        <span className="font-mono text-xs uppercase tracking-widest text-paper/60">
          Ficha de producto
        </span>
        <span className="font-display tracking-tight text-[9rem] leading-none tabular-nums">
          {padId(product.id)}
        </span>
      </div>

      <div className="bg-surface p-8 sm:p-10">
        <h1 className="font-display tracking-tight text-4xl sm:text-5xl leading-tight text-ink">
          {product.nombre}
        </h1>

        <p className="mt-4 font-mono text-3xl text-ink tabular-nums">
          {formatPrice(product.precio)}
        </p>

        {product.descripcion && (
          <section className="mt-8">
            <h2 className="font-mono text-xs uppercase tracking-widest text-muted mb-2">
              Descripción
            </h2>
            <p className="text-ink/80 leading-relaxed max-w-prose">{product.descripcion}</p>
          </section>
        )}

        <dl className="mt-10 pt-6 border-t border-line grid grid-cols-[auto_1fr] gap-x-8 gap-y-2 text-sm">
          <dt className="text-muted">ID del producto</dt>
          <dd className="font-mono">{product.id}</dd>
          <dt className="text-muted">Registrado</dt>
          <dd>{formatDate(product.createdAt)}</dd>
          <dt className="text-muted">Última edición</dt>
          <dd>{formatDate(product.updatedAt)}</dd>
        </dl>
      </div>
    </article>
  );
}

function DetailSkeleton() {
  return (
    <div className="grid gap-px bg-line border border-line lg:grid-cols-[5fr_7fr] animate-pulse">
      <div className="bg-ink/80 min-h-72" />
      <div className="bg-surface p-10 space-y-4">
        <div className="h-10 w-2/3 bg-line" />
        <div className="h-8 w-32 bg-line" />
        <div className="h-3 w-full bg-line/70" />
        <div className="h-3 w-5/6 bg-line/70" />
      </div>
    </div>
  );
}

export default function ProductDetailPage({ params }: PageProps<'/products/[id]'>) {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link
        href="/"
        className="inline-block mb-6 text-sm text-muted hover:text-ink transition-colors"
      >
        ← Volver a productos
      </Link>

      <Suspense fallback={<DetailSkeleton />}>
        <ProductDetail params={params} />
      </Suspense>
    </div>
  );
}
