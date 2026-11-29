import Link from 'next/link';
import type { Metadata } from 'next';
import AuthShell from '@/components/AuthShell';
import RegisterForm from '@/components/RegisterForm';

export const metadata: Metadata = { title: 'Crear cuenta · ProductStore' };

export default function RegisterPage() {
  return (
    <AuthShell
      title="Crear cuenta"
      subtitle="Las cuentas nuevas se crean con el rol de cliente."
      footer={
        <>
          ¿Ya tienes cuenta?{' '}
          <Link href="/login" className="text-ink underline underline-offset-4 hover:text-accent">
            Ingresa
          </Link>
        </>
      }
    >
      <RegisterForm />
    </AuthShell>
  );
}
