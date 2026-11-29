export interface Category {
  id: number;
  nombre: string;
}

export interface Product {
  id: number;
  nombre: string;
  // MySQL devuelve los DECIMAL como string ("249.90"); al crear llega como number
  precio: number | string;
  descripcion?: string | null;
  imageUrl?: string | null;
  categoryId?: number | null;
  category?: Category | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}
