import { CATEGORY_PAGES } from "@/lib/models"

export const SITE = {
  name: "Shree Ganesh Honda",
  tagline: "Authorised Dealer · Domjur, Howrah",
  bengaliTagline: "হণ্ডা অনুমোদিত ডোমজুর-এর একমাত্র অথোরাইজ ডিলার",
  hondaUrl: "https://www.honda2wheelersindia.com",
} as const

export const PHONES = {
  landline: { display: "033 2670 1010", href: "tel:+913326701010" },
  mobile: { display: "83350 47780", href: "tel:+918335047780" },
} as const

export const WHATSAPP_NUMBER = "918335047780"
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`

export const ADDRESS = {
  street: "Howrah Amta Road, Near Domjur B.D.O.",
  locality: "Domjur, Howrah – 711405",
  landmark: "Beside Shree Ganesh Electronics",
} as const

export const DIRECTIONS_URL =
  "https://www.google.com/maps/search/?api=1&query=Shree+Ganesh+Honda+Domjur+Howrah+711405"

export const MAP_EMBED_URL =
  "https://maps.google.com/maps?q=Domjur%20BDO%20Office%2C%20Howrah%20Amta%20Road%2C%20Domjur%2C%20Howrah%20711405&z=15&output=embed"

export type NavLink = {
  label: string
  href: string
}

// "#enquire" stays on the current page; "/#id" goes to the home page.
export const NAV_LINKS: NavLink[] = [
  { label: "Motorcycles", href: CATEGORY_PAGES.motorcycle.href },
  { label: "Scooters", href: CATEGORY_PAGES.scooter.href },
  { label: "Services", href: "/#services" },
  { label: "Visit Us", href: "/#visit" },
  { label: "Contact", href: "#enquire" },
]
