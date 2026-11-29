'use client';

import { useState, useEffect } from 'react';
import { Product, Category } from '@/types/product';
import { formatPrice, padId } from '@/lib/format';
import { inputClass } from '@/components/fields';
import { getAdminData, saveProduct, deleteProduct } from './actions';

type Notice = { type: 'ok' | 'error'; text: string } | null;

const emptyForm = { nombre: '', precio: '', descripcion: '', categoryId: '', imageUrl: '' };

async function requestData() {
  const result = await getAdminData();
  return result.success ? result.data : null;
}

export default function AdminPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [formData, setFormData] = useState(emptyForm);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState<Notice>(null);

  const applyData = (result: Awaited<ReturnType<typeof requestData>>) => {
    if (result) {
      setProducts(result.products);
      setCategories(result.categories);
    }
    setLoadError(result === null);
    setLoading(false);
  };

  const fetchProducts = async () => applyData(await requestData());

  useEffect(() => {
    // El setState ocurre en el callback de la promesa, no en el cuerpo del efecto
    let active = true;
    requestData().then((result) => {
      if (active) applyData(result);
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
    setSaving(true);
    const result = await saveProduct(editingId, {
      nombre: formData.nombre.trim(),
      precio: parseFloat(formData.precio),
      descripcion: formData.descripcion.trim() || undefined,
      categoryId: formData.categoryId ? Number(formData.categoryId) : null,
      imageUrl: formData.imageUrl.trim() || null,
    });
    setSaving(false);

    // Muestra el mensaje que devuelve el backend (400, 403, 404, ...)
    setNotice({ type: result.success ? 'ok' : 'error', text: result.message });
    if (result.success) {
      setFormData(emptyForm);
      setEditingId(null);
      fetchProducts();
    }
  };

  const handleEdit = (product: Product) => {
    setFormData({
      nombre: product.nombre,
      precio: product.precio.toString(),
      descripcion: product.descripcion || '',
      categoryId: product.categoryId ? String(product.categoryId) : '',
      imageUrl: product.imageUrl || '',
    });
    setEditingId(product.id);
    setNotice(null);
  };

  const handleDelete = async (product: Product) => {
    if (!confirm(`¿Estás seguro de eliminar "${product.nombre}"?`)) return;

    const result = await deleteProduct(product.id);
    setNotice({ type: result.success ? 'ok' : 'error', text: result.message });
    if (result.success) {
      if (editingId === product.id) handleCancel();
      fetchProducts();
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
                <label htmlFor="categoryId" className="block text-sm font-medium text-ink mb-1">
                  Categoría
                </label>
                <select
                  id="categoryId"
                  value={formData.categoryId}
                  onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
                  className={`${inputClass} appearance-none bg-[url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6'%3E%3Cpath d='M0 0l5 6 5-6z' fill='%236b675e'/%3E%3C/svg%3E")] bg-no-repeat bg-[right_0.75rem_center] pr-8`}
                >
                  <option value="">Sin categoría</option>
                  {categories.map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.nombre}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="imageUrl" className="block text-sm font-medium text-ink mb-1">
                  URL de la imagen <span className="font-normal text-muted">(opcional)</span>
                </label>
                <div className="flex gap-2">
                  <input
                    id="imageUrl"
                    type="url"
                    placeholder="https://…"
                    value={formData.imageUrl}
                    onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                    className={`${inputClass} min-w-0`}
                  />
                  {/^https?:\/\//.test(formData.imageUrl) && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={formData.imageUrl}
                      alt="Vista previa"
                      className="size-[42px] shrink-0 border border-line object-cover bg-white"
                    />
                  )}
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
                  <th className="px-4 py-3 text-left font-normal hidden xl:table-cell">Categoría</th>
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
                      <td className="px-4 py-4 hidden xl:table-cell"><div className="h-3 w-20 bg-line" /></td>
                      <td className="px-4 py-4"><div className="h-3 w-16 bg-line ml-auto" /></td>
                      <td className="px-4 py-4"><div className="h-3 w-24 bg-line ml-auto" /></td>
                    </tr>
                  ))}

                {!loading && loadError && (
                  <tr>
                    <td colSpan={5} className="px-4 py-12 text-center text-sm text-accent">
                      No se pudo cargar la información. Revisa que el backend esté corriendo.
                    </td>
                  </tr>
                )}

                {!loading && !loadError && products.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-4 py-12 text-center text-sm text-muted">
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
                      <div className="flex items-center gap-3">
                        {product.imageUrl ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={product.imageUrl} alt="" className="size-10 shrink-0 object-cover border border-line bg-white" />
                        ) : (
                          <span aria-hidden className="size-10 shrink-0 border border-dashed border-line" />
                        )}
                        <div className="min-w-0">
                          <span className="block">{product.nombre}</span>
                      {product.descripcion && (
                        <span className="block text-xs text-muted truncate max-w-[14rem]">
                          {product.descripcion}
                        </span>
                      )}
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-sm text-muted hidden xl:table-cell whitespace-nowrap">
                      {product.category?.nombre ?? '—'}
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
