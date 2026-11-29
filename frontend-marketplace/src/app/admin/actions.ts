'use server';

import { apiFetch } from '@/lib/backend';
import { getSession } from '@/lib/session';
import type { ApiResponse, Category, Product } from '@/types/product';

export type ProductInput = {
  nombre: string;
  precio: number;
  descripcion?: string;
  imageUrl?: string | null;
  categoryId?: number | null;
};

const denied = { success: false, message: 'No tienes permisos para realizar esta acción', data: null };

// Doble control: el proxy ya filtra /admin y la API valida el rol en cada llamada
async function isAdmin() {
  return (await getSession())?.role === 'ADMIN';
}

export async function getAdminData(): Promise<
  ApiResponse<{ products: Product[]; categories: Category[] } | null>
> {
  if (!(await isAdmin())) return denied;
  const [products, categories] = await Promise.all([
    apiFetch<Product[]>('/products'),
    apiFetch<Category[]>('/categories'),
  ]);
  if (!products.body.success) return { ...products.body, data: null };
  return {
    success: true,
    message: products.body.message,
    data: { products: products.body.data, categories: categories.body.data ?? [] },
  };
}

export async function saveProduct(id: number | null, input: ProductInput) {
  if (!(await isAdmin())) return denied;
  const { body } = await apiFetch<Product>(id ? `/products/${id}` : '/products', {
    method: id ? 'PUT' : 'POST',
    body: JSON.stringify(input),
  });
  return body;
}

export async function deleteProduct(id: number) {
  if (!(await isAdmin())) return denied;
  const { body } = await apiFetch<null>(`/products/${id}`, { method: 'DELETE' });
  return body;
}
