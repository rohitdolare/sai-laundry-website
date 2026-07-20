import { primaryBranch } from "@/content/branches";

export function telHref(phone: string) {
  return `tel:+91${phone.replace(/\D/g, "")}`;
}

export function whatsappHref(whatsapp: string, message?: string) {
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${whatsapp}${text}`;
}

export function formatPhone(phone: string) {
  const digits = phone.replace(/\D/g, "");
  if (digits.length === 10) {
    return `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`;
  }
  return phone;
}

export function defaultCallHref() {
  return telHref(primaryBranch.phone);
}

export function defaultWhatsAppHref(message?: string) {
  return whatsappHref(primaryBranch.whatsapp, message);
}
