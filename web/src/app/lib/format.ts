export function formatCurrency(n: number, currency: string = 'BRL', locale: string = 'pt-BR') {
  return new Intl.NumberFormat(locale, { style: 'currency', currency }).format(n);
}

export function formatPercent(n: number, locale: string = 'pt-BR') {
  return new Intl.NumberFormat(locale, { style: 'percent', maximumFractionDigits: 2 }).format(n);
}

export function formatNumber(n: number, locale: string = 'pt-BR') {
  return new Intl.NumberFormat(locale, { maximumFractionDigits: 2 }).format(n);
}

export function formatDateISO(d: Date) {
  const dt = new Date(d);
  dt.setHours(0, 0, 0, 0);
  return dt.toISOString().slice(0, 10);
}

