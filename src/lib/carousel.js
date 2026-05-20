export function normalizeIndex(index, length) {
  if (!Number.isInteger(length) || length <= 0) return 0;
  return ((index % length) + length) % length;
}

export function nextIndex(index, length) {
  return normalizeIndex(index + 1, length);
}
