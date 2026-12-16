import type { Metadata } from "next"

import { CategoryRange } from "@/components/models/category-range"

export const metadata: Metadata = {
  title: "Honda Motorcycles | Shree Ganesh Honda, Domjur, Howrah",
  description:
    "Every Honda motorcycle at Shree Ganesh Honda, Domjur: Shine, SP 125, CB125 Hornet, SP 160, Unicorn, Hornet 2.0 and NX200. Compare colours and specs, then book a test ride.",
}

export default function MotorcyclesPage() {
  return <CategoryRange category="motorcycle" />
}
