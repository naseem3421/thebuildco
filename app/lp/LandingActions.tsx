"use client";

import React from "react";
import { siteConfig, getWhatsAppUrl } from "@/config/site";
import { trackPhoneClick, trackWhatsAppClick } from "@/lib/analytics";
import { MessageCircle, Phone } from "lucide-react";

export function CallLink({ className = "", label = "Call" }: { className?: string; label?: string }) {
  return (
    <a href={siteConfig.contact.phoneHref} onClick={() => trackPhoneClick("header")} className={className}>
      <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
      {label}
    </a>
  );
}

export function WhatsAppLink({
  className = "",
  label = "WhatsApp us",
  message = siteConfig.whatsappMessages.default,
}: {
  className?: string;
  label?: string;
  message?: string;
}) {
  return (
    <a
      href={getWhatsAppUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackWhatsAppClick("sticky_mobile", "landing_page")}
      className={className}
    >
      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
      {label}
    </a>
  );
}
