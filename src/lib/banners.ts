import type { StaticImageData } from "next/image"

import activa125Banner from "@/assets/banner-activa-125.jpg"
import cb125HornetBanner from "@/assets/banner-cb125-hornet.jpg"
import dioBanner from "@/assets/banner-dio.jpg"

export type Banner = {
  image: StaticImageData
  alt: string
  modelId: string
}

const DIO: Banner = {
  image: dioBanner,
  alt: "Honda Dio 110 and Dio 125 – Dio Wanna Have Fun?",
  modelId: "dio125",
}

const CB125_HORNET: Banner = {
  image: cb125HornetBanner,
  alt: "Introducing the all new Honda CB125 Hornet",
  modelId: "cb125",
}

const ACTIVA_125: Banner = {
  image: activa125Banner,
  alt: "Honda Activa 125 – Scooter bole toh Activa",
  modelId: "activa125",
}

export const HERO_BANNERS = [DIO, CB125_HORNET, ACTIVA_125]

export const SPOTLIGHT_BANNERS = [CB125_HORNET, ACTIVA_125]
