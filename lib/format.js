export function formatPrice(n) {
  return new Intl.NumberFormat("ru-RU").format(Math.round(Number(n) || 0));
}
