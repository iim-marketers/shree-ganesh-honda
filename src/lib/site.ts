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

// Exact showroom pin, taken from the dealership's Google Maps listing.
export const MAP_COORDS = { lat: 29.9548207, lng: 74.9734247 } as const

export const DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${MAP_COORDS.lat},${MAP_COORDS.lng}`

// Google's "Embed a map" format. The 1s… segment is the listing's place ID,
// so the info card shows the dealership itself rather than a bare pin.
const MAP_PLACE_ID = "0x39112b4af329dbb9:0xcaa1ed63f4951ec1"
const MAP_PLACE_NAME =
  "Shri Ganesh Honda - Motorcycles & Scooters Authorized Dealership in Raman Mandi"

export const MAP_EMBED_URL =
  "https://www.google.com/maps/embed?pb=" +
  [
    "!1m18!1m12!1m3!1d1000",
    `!2d${MAP_COORDS.lng}!3d${MAP_COORDS.lat}`,
    "!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1",
    `!3m3!1m2!1s${encodeURIComponent(MAP_PLACE_ID)}!2s${encodeURIComponent(MAP_PLACE_NAME)}`,
    "!5e0!3m2!1sen!2sin!4v1734400000000!5m2!1sen!2sin",
  ].join("")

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
