import { PhoneIcon } from "lucide-react"

import { WhatsAppIcon } from "@/components/shared/whatsapp-icon"
import { PHONES, WHATSAPP_URL } from "@/lib/site"
import { cn } from "@/lib/utils"

const buttonClass =
  "flex size-13.5 items-center justify-center rounded-full text-white shadow-[0_6px_18px_rgba(0,0,0,0.25)] transition-transform hover:scale-110"

export function FloatingActions() {
  return (
    <div className="fixed right-4.5 bottom-4.5 z-30 grid gap-3">
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener"
        aria-label="Chat on WhatsApp"
        className={cn(buttonClass, "bg-whatsapp")}
      >
        <WhatsAppIcon className="size-6.5" />
      </a>
      <a
        href={PHONES.mobile.href}
        aria-label="Call the showroom"
        className={cn(buttonClass, "bg-primary")}
      >
        <PhoneIcon className="size-6 fill-current" />
      </a>
    </div>
  )
}
