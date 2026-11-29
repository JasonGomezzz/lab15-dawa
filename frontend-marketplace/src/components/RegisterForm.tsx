'use client';

import { useActionState } from 'react';
import { register } from '@/app/(auth)/actions';
import { inputClass, labelClass, primaryButtonClass } from './fields';

export default function RegisterForm() {
  const [state, action, pending] = useActionState(register, {});

  return (
    <form action={action} className="space-y-4">
      <div>
        <label htmlFor="nombre" className={labelClass}>Nombre</label>
        <input
          id="nombre"
          name="nombre"
          type="text"
          required
          minLength={2}
          maxLength={80}
          autoComplete="name"
          defaultValue={state.fields?.nombre}
          className={inputClass}
        />
      </div>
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
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="password" className={labelClass}>Contraseña</label>
          <input
            id="password"
            name="password"
            type="password"
            required
            minLength={8}
            maxLength={72}
            autoComplete="new-password"
            aria-describedby="password-hint"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="confirm" className={labelClass}>Repetir contraseña</label>
          <input
            id="confirm"
            name="confirm"
            type="password"
            required
            autoComplete="new-password"
            className={inputClass}
          />
        </div>
      </div>
      <p id="password-hint" className="text-xs text-muted">
        Mínimo 8 caracteres, combinando letras y números.
      </p>

      <p role="alert" aria-live="polite" className="min-h-5 text-sm text-accent">
        {state.error}
      </p>

      <button type="submit" disabled={pending} className={primaryButtonClass}>
        {pending ? 'Creando cuenta…' : 'Crear cuenta'}
      </button>
    </form>
  );
}
