'use client';

import { useState, useEffect } from 'react';
import { Product, ApiResponse } from '@/types/product';
import { API_URL } from '@/lib/api';
import { formatPrice, padId } from '@/lib/format';

type Notice = { type: 'ok' | 'error'; text: string } | null;

const emptyForm = { nombre: '', precio: '', descripcion: '' };

async function requestProducts(): Promise<Product[] | null> {
  try {
    const res = await fetch(`${API_URL}/products`);
    const data: ApiResponse<Product[]> = await res.json();
    return data.success ? data.data : null;
  } catch (error) {
    console.error('Error:', error);
    return null;
  }
}

const inputClass =
  'w-full px-3 py-2 bg-white border border-line text-ink placeholder:text-muted/60 focus:outline-none focus-visible:outline-none focus:border-ink focus:ring-1 focus:ring-ink transition-colors';

export default function AdminPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [formData, setFormData] = useState(emptyForm);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState<Notice>(null);

  const fetchProducts = async () => {
    const result = await requestProducts();
    if (result) setProducts(result);
    setLoadError(result === null);
    setLoading(false);
  };

  useEffect(() => {
    // El setState ocurre en el callback de la promesa, no en el cuerpo del efecto
    let active = true;
    requestProducts().then((result) => {
      if (!active) return;
      if (result) setProducts(result);
      setLoadError(result === null);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  // El aviso desaparece solo a los 4 segundos
  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(null), 4000);
    return () => clearTimeout(timer);
  }, [notice]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const url = editingId
      ? `${API_URL}/products/${editingId}`
      : `${API_URL}/products`;
    const method = editingId ? 'PUT' : 'POST';

    setSaving(true);
    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nombre: formData.nombre.trim(),
          precio: parseFloat(formData.precio),
          descripcion: formData.descripcion.trim() || undefined,
        }),
      });
      const data: ApiResponse<Product | null> = await res.json();

      if (res.ok) {
        setNotice({ type: 'ok', text: data.message });
        setFormData(emptyForm);
        setEditingId(null);
        fetchProducts();
      } else {
        // Muestra el mensaje que devuelve el backend (400, 404, ...)
        setNotice({ type: 'error', text: data.message });
      }
    } catch (error) {
      console.error('Error:', error);
      setNotice({ type: 'error', text: 'No se pudo conectar con el servidor' });
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (product: Product) => {
    setFormData({
      nombre: product.nombre,
      precio: product.precio.toString(),
      descripcion: product.descripcion || '',
    });
    setEditingId(product.id);
    setNotice(null);
  };

  const handleDelete = async (product: Product) => {
    if (!confirm(`¿Estás seguro de eliminar "${product.nombre}"?`)) return;

    try {
      const res = await fetch(`${API_URL}/products/${product.id}`, {
        method: 'DELETE',
      });
      const data: ApiResponse<null> = await res.json();
      setNotice({ type: res.ok ? 'ok' : 'error', text: data.message });
      if (res.ok) {
        if (editingId === product.id) handleCancel();
        fetchProducts();
      }
    } catch (error) {
      console.error('Error:', error);
      setNotice({ type: 'error', text: 'No se pudo conectar con el servidor' });
    }
  };

  const handleCancel = () => {
    setFormData(emptyForm);
    setEditingId(null);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <header className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between border-b border-ink pb-6">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-muted mb-2">Panel</p>
          <h1 className="font-display tracking-tight text-5xl sm:text-6xl leading-none text-ink">
            Administración de Productos
          </h1>
        </div>
        {!loading && !loadError && (
          <p className="font-mono text-sm text-muted tabular-nums">
            {products.length} registrados
          </p>
        )}
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-[20rem_minmax(0,1fr)] gap-8 items-start">
        {/* Formulario */}
        <div className="lg:sticky lg:top-24">
          <div
            className={`bg-surface border p-6 transition-colors ${
              editingId ? 'border-accent' : 'border-line'
            }`}
          >
            <div className="flex items-baseline justify-between mb-5">
              <h2 className="font-display tracking-tight text-3xl text-ink">
                {editingId ? 'Editar Producto' : 'Crear Producto'}
              </h2>
              {editingId && (
                <span className="font-mono text-xs text-accent">N.º {padId(editingId)}</span>
              )}
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="nombre" className="block text-sm font-medium text-ink mb-1">
                  Nombre
                </label>
                <input
                  id="nombre"
                  type="text"
                  required
                  minLength={2}
                  maxLength={100}
                  placeholder="Ej. Teclado mecánico Redragon"
                  value={formData.nombre}
                  onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="precio" className="block text-sm font-medium text-ink mb-1">
                  Precio
                </label>
                <div className="relative">
                  <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 font-mono text-sm text-muted">
                    S/
                  </span>
                  <input
                    id="precio"
                    type="number"
                    step="0.01"
                    min="0.01"
                    required
                    placeholder="0.00"
                    value={formData.precio}
                    onChange={(e) => setFormData({ ...formData, precio: e.target.value })}
                    className={`${inputClass} pl-9 font-mono tabular-nums`}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="descripcion" className="block text-sm font-medium text-ink mb-1">
                  Descripción <span className="font-normal text-muted">(opcional)</span>
                </label>
                <textarea
                  id="descripcion"
                  rows={3}
                  placeholder="Características principales"
                  value={formData.descripcion}
                  onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
                  className={`${inputClass} resize-y`}
                />
              </div>

              <div className="flex gap-2 pt-1">
                <button
                  type="submit"
                  disabled={saving}
                  className="flex-1 bg-ink text-paper py-2.5 text-sm font-medium hover:bg-ink/85 disabled:opacity-60 disabled:cursor-wait transition-colors"
                >
                  {saving ? 'Guardando…' : editingId ? 'Actualizar' : 'Crear'}
                </button>
                {editingId && (
                  <button
                    type="button"
                    onClick={handleCancel}
                    className="px-4 py-2.5 text-sm border border-line text-muted hover:text-ink hover:border-ink transition-colors"
                  >
                    Cancelar
                  </button>
                )}
              </div>

              <p
                role="status"
                aria-live="polite"
                className={`min-h-5 text-sm ${notice?.type === 'error' ? 'text-accent' : 'text-ok'}`}
              >
                {notice?.text}
              </p>
            </form>
          </div>
        </div>

        {/* Tabla */}
        <div className="min-w-0">
          <div className="bg-surface border border-line overflow-x-auto">
            <table className="w-full">
              <thead className="border-b border-line">
                <tr className="font-mono text-[11px] uppercase tracking-widest text-muted">
                  <th className="px-4 py-3 text-left font-normal w-16">N.º</th>
                  <th className="px-4 py-3 text-left font-normal">Nombre</th>
                  <th className="px-4 py-3 text-right font-normal">Precio</th>
                  <th className="px-4 py-3 text-right font-normal">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {loading &&
                  Array.from({ length: 5 }).map((_, i) => (
                    <tr key={i} className="animate-pulse">
                      <td className="px-4 py-4"><div className="h-3 w-6 bg-line" /></td>
                      <td className="px-4 py-4"><div className="h-3 w-48 bg-line" /></td>
                      <td className="px-4 py-4"><div className="h-3 w-16 bg-line ml-auto" /></td>
                      <td className="px-4 py-4"><div className="h-3 w-24 bg-line ml-auto" /></td>
                    </tr>
                  ))}

                {!loading && loadError && (
                  <tr>
                    <td colSpan={4} className="px-4 py-12 text-center text-sm text-accent">
                      No se pudo conectar con la API en <span className="font-mono">{API_URL}</span>
                    </td>
                  </tr>
                )}

                {!loading && !loadError && products.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-4 py-12 text-center text-sm text-muted">
                      Aún no hay productos. Crea el primero con el formulario.
                    </td>
                  </tr>
                )}

                {products.map((product) => (
                  <tr
                    key={product.id}
                    className={`transition-colors ${
                      editingId === product.id
                        ? 'bg-accent/[0.07] shadow-[inset_3px_0_0_var(--color-accent)]'
                        : 'hover:bg-white'
                    }`}
                  >
                    <td className="px-4 py-4 font-mono text-xs text-muted tabular-nums">
                      {padId(product.id)}
                    </td>
                    <td className="px-4 py-4 text-sm text-ink">
                      <span className="block">{product.nombre}</span>
                      {product.descripcion && (
                        <span className="block text-xs text-muted truncate max-w-[18rem]">
                          {product.descripcion}
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-4 text-sm text-ink text-right font-mono tabular-nums whitespace-nowrap">
                      {formatPrice(product.precio)}
                    </td>
                    <td className="px-4 py-4 text-sm text-right whitespace-nowrap">
                      <button
                        onClick={() => handleEdit(product)}
                        className="text-muted hover:text-ink underline-offset-4 hover:underline mr-4"
                      >
                        Editar
                      </button>
                      <button
                        onClick={() => handleDelete(product)}
                        className="text-accent hover:text-accent/70 underline-offset-4 hover:underline"
                      >
                        Eliminar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
