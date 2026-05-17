export function formatPrice(n: number): string {
  return `£${n.toFixed(2)}`;
}

export function displayPrice(item: {
  single: number;
  double: number | null;
}): string {
  if (item.double === null) return formatPrice(item.single);
  return `${formatPrice(item.single)} / ${formatPrice(item.double)}`;
}
