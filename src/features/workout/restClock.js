// Lo que queda de descanso, con centésimas: 43270 ms → «00:43,27».
export function formatRest(ms) {
  const hundredths = Math.max(0, Math.ceil(ms / 10));
  const two = (value) => String(value).padStart(2, '0');
  return `${two(Math.floor(hundredths / 6000))}:${two(Math.floor(hundredths / 100) % 60)},${two(hundredths % 100)}`;
}
