import Link from 'next/link';
import { Suspense } from 'react';
import type { Metadata } from 'next';
import AuthShell from '@/components/AuthShell';
import LoginForm from '@/components/LoginForm';

export const metadata: Metadata = { title: 'Ingresar · ProductStore' };

export default function LoginPage() {
  return (
    <AuthShell
      title="Ingresar"
      subtitle="Usa tu correo y contraseña para ver el catálogo."
      footer={
        <>
          ¿Aún no tienes cuenta?{' '}
          <Link href="/register" className="text-ink underline underline-offset-4 hover:text-accent">
            Regístrate
          </Link>
        </>
      }
    >
      {/* useSearchParams (para ?next=) necesita un límite de Suspense */}
      <Suspense>
        <LoginForm />
      </Suspense>
    </AuthShell>
  );
}
