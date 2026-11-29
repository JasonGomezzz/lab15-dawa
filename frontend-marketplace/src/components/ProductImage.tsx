import type { Product } from '@/types/product';
import { padId } from '@/lib/format';

/*
  Foto del producto o, si no tiene ImageUrl, una placa tipográfica.
  Se usa <img> y no next/image porque la URL la escribe el admin
  y puede venir de cualquier dominio.
*/
export default function ProductImage({
  product,
  className = '',
  large = false,
}: {
  product: Product;
  className?: string;
  large?: boolean;
}) {
  if (product.imageUrl) {
    return (
      <div className={`relative overflow-hidden bg-white ${className}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.imageUrl}
          alt={product.nombre}
          loading="lazy"
          className="absolute inset-0 size-full object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex flex-col justify-between bg-[repeating-linear-gradient(135deg,transparent_0_10px,rgb(27_26_23/0.035)_10px_11px)] bg-paper p-4 ${className}`}
    >
      <span className="font-mono text-[10px] uppercase tracking-widest text-muted">
        {product.category?.nombre ?? 'Sin categoría'} · sin foto
      </span>
      <span
        className={`self-end font-display tracking-tight leading-none text-ink/15 tabular-nums ${
          large ? 'text-[9rem]' : 'text-7xl'
        }`}
      >
        {padId(product.id)}
      </span>
    </div>
  );
}
