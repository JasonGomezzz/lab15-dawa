'use client';

import { useActionState } from 'react';
import { useSearchParams } from 'next/navigation';
import { login } from '@/app/(auth)/actions';
import { inputClass, labelClass, primaryButtonClass } from './fields';

export default function LoginForm() {
  const [state, action, pending] = useActionState(login, {});
  const next = useSearchParams().get('next') ?? '/';

  return (
    <form action={action} className="space-y-4">
      <input type="hidden" name="next" value={next} />
      <div>
        <label htmlFor="email" className={labelClass}>Correo</label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          defaultValue={state.fields?.email}
          className={inputClass}
        />
      </div>
      <div>
        <label htmlFor="password" className={labelClass}>Contraseña</label>
        <input
          id="password"
          name="password"
          type="password"
          required
          autoComplete="current-password"
          className={inputClass}
        />
      </div>

      <p role="alert" aria-live="polite" className="min-h-5 text-sm text-accent">
        {state.error}
      </p>

      <button type="submit" disabled={pending} className={primaryButtonClass}>
        {pending ? 'Ingresando…' : 'Ingresar'}
      </button>
    </form>
  );
}
