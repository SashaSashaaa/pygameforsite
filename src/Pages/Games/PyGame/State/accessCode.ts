const SUFFIX = "2222";

export function accessCode(date = new Date()) {
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  return `${hours}${minutes}${SUFFIX}`;
}

export function isAccessCode(code: string, now = Date.now()) {
  return [-1, 0, 1].some((shift) => accessCode(new Date(now + shift * 60_000)) === code);
}
