export type Role = 'ADMIN' | 'CUSTOMER';

export interface SessionUser {
  id: number;
  nombre: string;
  email: string;
  role: Role;
}

// Estado que devuelven las server actions de los formularios
export interface FormState {
  error?: string;
  fields?: Record<string, string>;
}
