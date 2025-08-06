export function first<T>(array: T[], n: number = 1) {
  return array.slice(0, n);
}

export function getFirstWord(text: string) {
  if (!text) return "";
  return text.trim().split(/\s+/)[0] || "";
}

export function arraysEqual<T>(arr1: T[], arr2: T[]) {
  if (arr1.length !== arr2.length) return false;

  // Create sorted copies to compare order-insensitively
  const sorted1 = [...arr1].sort();
  const sorted2 = [...arr2].sort();

  for (let i = 0; i < sorted1.length; i++) {
    if (sorted1[i] !== sorted2[i]) return false;
  }
  return true;
}
