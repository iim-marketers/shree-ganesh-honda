import type { Metadata } from "next"

import { CategoryRange } from "@/components/models/category-range"

export const metadata: Metadata = {
  title: "Honda Scooters | Shree Ganesh Honda, Domjur, Howrah",
  description:
    "Every Honda scooter at Shree Ganesh Honda, Domjur: Activa 110, Activa 125, Dio 110 and Dio 125. Compare colours and specs, then book a test ride.",
}

export default function ScootersPage() {
  return <CategoryRange category="scooter" />
}
