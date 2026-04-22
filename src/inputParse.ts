export const readValue = (input: HTMLInputElement): string | null => {
  const v = input.value.trim();
  return v === "" ? null : v;
};

export const readIndex = (input: HTMLInputElement): number | null => {
  const raw = input.value.trim();
  if (raw === "") return null;
  const n = Number(raw);
  return Number.isFinite(n) && Number.isInteger(n) ? n : null;
};
