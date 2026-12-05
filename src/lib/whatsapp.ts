export function formatBRL(value: string | number | null | undefined): string | null {
  if (value === null || value === undefined || value === '') return null;
  const num = Number(value);
  if (!Number.isFinite(num)) return null;
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(num);
}

export function buildWhatsAppUrl(rawPhone: string | undefined | null, message: string): string {
  const digits = (rawPhone || '').replace(/\D/g, '');
  const encodedText = encodeURIComponent(message);
  if (digits.length >= 10) {
    const withCountry = digits.startsWith('55') ? digits : `55${digits}`;
    return `https://wa.me/${withCountry}?text=${encodedText}`;
  }
  return `https://api.whatsapp.com/send?text=${encodedText}`;
}
