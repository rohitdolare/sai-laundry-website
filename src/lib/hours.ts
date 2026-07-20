import { hours } from "@/content/branches";

/** Kolhapur / India business hours helpers (IST) */
export function getIstNow() {
  return new Date(
    new Date().toLocaleString("en-US", { timeZone: "Asia/Kolkata" }),
  );
}

export function isClosedDay(date = getIstNow()) {
  // Tuesday = 2
  return date.getDay() === 2;
}

export function isOpenNow(date = getIstNow()) {
  if (isClosedDay(date)) return false;
  const minutes = date.getHours() * 60 + date.getMinutes();
  const open = 9 * 60;
  const close = 20 * 60;
  return minutes >= open && minutes < close;
}

export function getOpenStatus(): "open" | "closedToday" | "closedHours" {
  const now = getIstNow();
  if (isClosedDay(now)) return "closedToday";
  if (isOpenNow(now)) return "open";
  return "closedHours";
}

export { hours };
