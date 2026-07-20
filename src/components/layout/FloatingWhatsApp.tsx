"use client";

import { MessageCircle } from "lucide-react";
import { defaultWhatsAppHref } from "@/lib/contact";

export function FloatingWhatsApp({ message }: { message: string }) {
  return (
    <a
      href={defaultWhatsAppHref(message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp"
      className="fixed bottom-6 right-6 z-40 hidden min-h-14 min-w-14 items-center justify-center rounded-full bg-gold text-on-gold shadow-[var(--shadow-soft)] transition-transform hover:scale-105 hover:bg-gold-soft md:inline-flex"
    >
      <MessageCircle className="size-6" />
    </a>
  );
}
