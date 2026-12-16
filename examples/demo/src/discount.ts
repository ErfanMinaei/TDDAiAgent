export function discount(price: number, percent: number): number {
  if (!Number.isFinite(price) || price < 0 || !Number.isFinite(percent) || percent < 0 || percent > 100) throw new RangeError('Invalid price or percentage');
  return Math.round(price * (100 - percent)) / 100;
}
