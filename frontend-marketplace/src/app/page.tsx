import Link from 'next/link';
import { Suspense } from 'react';
import { Product, Category } from '@/types/product';
import { apiFetch } from '@/lib/backend';
import { formatPrice, padId } from '@/lib/format';
import ProductImage from '@/components/ProductImage';

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

async function getProducts(categoryId?: number): Promise<Product[] | null> {
  const query = categoryId ? `?categoryId=${categoryId}` : '';
  const { body } = await apiFetch<Product[]>(`/products${query}`);
  return body.success ? body.data : null;
}

async function getCategories(): Promise<Category[]> {
  const { body } = await apiFetch<Category[]>('/categories');
  return body.success ? body.data : [];
}

function CategoryFilter({ categories, active }: { categories: Category[]; active?: number }) {
  const chip =
    'shrink-0 px-3.5 py-1.5 border text-sm transition-colors';
  const on = 'border-ink bg-ink text-paper';
  const off = 'border-line text-muted hover:border-ink hover:text-ink';

  return (
    <nav aria-label="Filtrar por categoría" className="mb-6 -mx-4 px-4 overflow-x-auto">
      <div className="flex gap-2 w-max">
        <Link href="/" scroll={false} aria-current={!active ? 'true' : undefined} className={`${chip} ${!active ? on : off}`}>
          Todas
        </Link>
        {categories.map((category) => (
          <Link
            key={category.id}
            href={`/?categoria=${category.id}`}
            scroll={false}
            aria-current={active === category.id ? 'true' : undefined}
            className={`${chip} ${active === category.id ? on : off}`}
          >
            {category.nombre}
          </Link>
        ))}
      </div>
    </nav>
  );
}

async function Catalog({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const raw = Number(params.categoria);
  const activeId = Number.isInteger(raw) && raw > 0 ? raw : undefined;

  const [products, categories] = await Promise.all([getProducts(activeId), getCategories()]);
  const activeCategory = categories.find((c) => c.id === activeId);

  return (
    <>
      {params.acceso === 'denegado' && (
        <p role="status" className="mb-6 border-l-2 border-accent bg-surface px-4 py-3 text-sm">
          Tu cuenta es de <strong>cliente</strong>: el panel de administración solo está disponible para administradores.
        </p>
      )}

      <CategoryFilter categories={categories} active={activeId} />

      {products === null ? (
        <div className="border border-accent/40 bg-surface px-6 py-10">
          <p className="font-display tracking-tight text-2xl">No pudimos cargar el catálogo.</p>
          <p className="mt-1 text-sm text-muted">Revisa que el backend esté corriendo e inténtalo de nuevo.</p>
        </div>
      ) : products.length === 0 ? (
        <div className="text-center py-16 bg-surface border border-line">
          <p className="font-display tracking-tight text-2xl">
            {activeCategory ? `No hay productos en ${activeCategory.nombre}` : 'No hay productos disponibles'}
          </p>
          {activeCategory && (
            <Link href="/" className="mt-2 inline-block text-sm text-muted underline underline-offset-4 hover:text-ink">
              Ver todas las categorías
            </Link>
          )}
        </div>
      ) : (
        <>
          <p className="mb-4 font-mono text-xs uppercase tracking-widest text-muted">
            {products.length} {products.length === 1 ? 'artículo' : 'artículos'}
            {activeCategory && <> en {activeCategory.nombre}</>}
          </p>
          {/* Cuadrícula "pliego": cada celda dibuja su borde derecho e inferior; si la última fila queda incompleta no aparecen huecos grises */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-l border-t border-line">
            {products.map((product) => (
              <Link
                key={product.id}
                href={`/products/${product.id}`}
                className="group flex flex-col bg-surface border-r border-b border-line transition-colors hover:bg-white"
              >
                <ProductImage product={product} className="aspect-[4/3] border-b border-line" />

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between font-mono text-xs text-muted">
                    <span>
                      N.º {padId(product.id)}
                      {product.category && <> · {product.category.nombre}</>}
                    </span>
                    <span
                      aria-hidden
                      className="text-accent opacity-0 -translate-x-1 transition-all group-hover:opacity-100 group-hover:translate-x-0"
                    >
                      Ver →
                    </span>
                  </div>

                  <h2 className="mt-3 font-display tracking-tight text-[1.7rem] leading-tight text-ink">
                    {product.nombre}
                  </h2>

                  {product.descripcion && (
                    <p className="mt-2 text-sm text-muted line-clamp-2">{product.descripcion}</p>
                  )}

                  <p className="mt-auto pt-5 font-mono text-lg text-ink tabular-nums">
                    {formatPrice(product.precio)}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </>
      )}
    </>
  );
}

function CatalogSkeleton() {
  return (
    <>
      <div className="mb-6 flex gap-2">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="h-8 w-24 bg-line/70 animate-pulse" />
        ))}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-line border border-line mt-8">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="bg-surface animate-pulse">
            <div className="aspect-[4/3] bg-line/50" />
            <div className="p-6">
              <div className="h-3 w-24 bg-line" />
              <div className="mt-4 h-6 w-3/4 bg-line" />
              <div className="mt-8 h-4 w-20 bg-line" />
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default function HomePage({ searchParams }: PageProps<'/'>) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <header className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between border-b border-ink pb-6">
        <h1 className="font-display tracking-tight text-6xl sm:text-7xl leading-none text-ink">Productos</h1>
        <p className="max-w-xs text-sm text-muted sm:text-right">
          Tecnología y accesorios. Precios en soles; toca un producto para ver su ficha.
        </p>
      </header>

      <Suspense fallback={<CatalogSkeleton />}>
        <Catalog searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
