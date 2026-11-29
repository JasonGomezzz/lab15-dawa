const currency = new Intl.NumberFormat('es-PE', {
  style: 'currency',
  currency: 'PEN',
  minimumFractionDigits: 2,
});

export function formatPrice(value: number | string) {
  return currency.format(Number(value));
}

export function formatDate(value?: string) {
  if (!value) return '—';
  return new Intl.DateTimeFormat('es-PE', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'America/Lima',
  }).format(new Date(value));
}

export function padId(id: number) {
  return String(id).padStart(2, '0');
}
