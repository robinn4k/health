// Mezcla de dos posturas: los números, uno a uno; lo demás, de la primera.
export function mixPose(a, b, t) {
  if (typeof a === 'number') return a + ((b ?? a) - a) * t;
  if (Array.isArray(a)) return a.map((v, i) => mixPose(v, b?.[i], t));
  if (a && typeof a === 'object') return Object.fromEntries(Object.keys(a).map(key => [key, mixPose(a[key], b?.[key], t)]));
  return a;
}
