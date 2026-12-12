// Espace ordinaire entre les milliers : lisible à l'écran et dans le PDF.
export const formatAr = (n) => `${String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} Ar`;

// "1 500 000" -> 1500000 ; renvoie null si le prix n'est pas un entier > 0.
export function parsePrice(text) {
  const clean = String(text).replace(/\s/g, '');
  if (!/^\d+$/.test(clean)) return null;
  const n = Number(clean);
  return Number.isSafeInteger(n) && n > 0 ? n : null;
}