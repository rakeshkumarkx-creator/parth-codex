"use client";

import { useEffect } from "react";
import { CONTACT } from "@/data/siteData";

export default function FloatingWhatsApp() {
  useEffect(() => {
    const button = document.querySelector(".floating-whatsapp");
    const hero = document.querySelector(".hero-section");
    if (!button) return;
    if (!hero) {
      button.classList.remove("floating-whatsapp-hidden");
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => button.classList.toggle("floating-whatsapp-hidden", entry.isIntersecting),
      { threshold: 0.01 },
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return (
    <a
      href={CONTACT.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      className="floating-whatsapp floating-whatsapp-hidden"
      aria-label="Chat with PARTH CODEX on WhatsApp"
      title="Chat with PARTH CODEX on WhatsApp"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path
          fill="currentColor"
          d="M12.04 2a9.9 9.9 0 0 0-8.56 14.87L2 22l5.29-1.39A9.96 9.96 0 1 0 12.04 2Zm0 18.1a8.1 8.1 0 0 1-4.13-1.13l-.3-.18-3.14.83.84-3.06-.2-.31A8.12 8.12 0 1 1 12.04 20.1Zm4.45-6.08c-.24-.12-1.43-.7-1.65-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1.01-.37-1.93-1.18-.71-.63-1.19-1.41-1.33-1.65-.14-.24-.01-.37.1-.49.11-.1.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.19-.46-.39-.4-.54-.41h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.31.98 2.47c.12.16 1.69 2.58 4.1 3.62.57.25 1.02.4 1.37.51.58.18 1.11.15 1.53.09.47-.07 1.43-.58 1.63-1.14.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28Z"
        />
      </svg>
      <span>WhatsApp</span>
    </a>
  );
}
