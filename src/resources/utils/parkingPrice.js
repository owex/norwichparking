// Standard daytime prices only, for whole-hour stays supported by the selector.
export function priceForStay(park, hours) {
  if (!Number.isInteger(hours) || hours < 1 || hours > 6) throw new RangeError('Choose a stay from 1 to 6 hours')
  return park.prices[hours - 1]
}
