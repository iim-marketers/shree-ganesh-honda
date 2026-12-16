import type { Metadata } from "next"
import { Barlow, Barlow_Condensed } from "next/font/google"
import "./globals.css"

const barlow = Barlow({
  variable: "--font-barlow",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
})

const barlowCondensed = Barlow_Condensed({
  variable: "--font-barlow-condensed",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
})

export const metadata: Metadata = {
  title: "Shree Ganesh Honda | Authorised Honda Two-Wheeler Dealer, Domjur, Howrah",
  description:
    "Shree Ganesh Honda – the only authorised Honda two-wheeler dealer in Domjur, Howrah. Explore Shine, SP, Hornet, Unicorn, NX200, Activa and Dio. Book a test ride today.",
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${barlow.variable} ${barlowCondensed.variable}`}>
      <body>{children}</body>
    </html>
  )
}
