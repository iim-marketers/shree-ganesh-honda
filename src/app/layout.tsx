import type { Metadata } from "next"
import { Barlow, Barlow_Condensed } from "next/font/google"

import { FloatingActions } from "@/components/layout/floating-actions"
import { SiteFooter } from "@/components/layout/site-footer"
import { SiteHeader } from "@/components/layout/site-header"
import { TopBar } from "@/components/layout/top-bar"
import { ModelDialog } from "@/components/models/model-dialog"
import { ShowroomProvider } from "@/components/providers/showroom-provider"
import { PendingSectionScroll } from "@/components/shared/site-link"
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
      <body>
        <ShowroomProvider>
          <TopBar />
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
          <FloatingActions />
          <ModelDialog />
          <PendingSectionScroll />
        </ShowroomProvider>
      </body>
    </html>
  )
}
