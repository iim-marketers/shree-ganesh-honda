export type ModelCategory = "motorcycle" | "scooter"

export type ModelColour = {
  name: string
  hex: string
  image: string
}

export type ModelSpec = {
  displacement: string
  power?: string
  torque: string
  gearbox?: string
  starting: string
  brakes: string
  fuelTank: string
  kerbWeight: string
  groundClearance: string
}

export type HondaModel = {
  id: string
  name: string
  category: ModelCategory
  tag?: string
  tagline: string
  path: string
  colours: ModelColour[]
  spec: ModelSpec
}

const CDN_BASE =
  "https://edge.sitecorecloud.io/hondamotorc388f-hmsi8ece-prodb777-e813/media/Project/HONDA2WI/honda2wheelersindia/"

function colour(name: string, hex: string, imagePath: string): ModelColour {
  return { name, hex, image: CDN_BASE + imagePath }
}

export const MODELS: HondaModel[] = [
  {
    id: "shine100dx",
    name: "Shine 100 DX",
    category: "motorcycle",
    tag: "New",
    tagline: "The everyday 100cc commuter, now deluxe",
    path: "/motorcycle/shine-100-dx",
    colours: [
      colour("Imperial Red Metallic", "#a11a16", "motorcycle/shine-100-dx/Honda-Shine-100-DX-360/1-(1).png"),
      colour("Pearl Igneous Black", "#111", "motorcycle/shine-100-dx/color/Honda-Shine-100-DX-Color2.png"),
      colour("Athletic Blue Metallic", "#0063ad", "motorcycle/shine-100-dx/color/Honda-Shine-100-DX-Color3.png"),
      colour("Geny Gray Metallic", "#6b6a69", "motorcycle/shine-100-dx/color/Honda-Shine-100-DX-Color1.png"),
    ],
    spec: {
      displacement: "98.98 cc",
      torque: "8.05 Nm @ 5000 rpm",
      fuelTank: "10.0 L",
      kerbWeight: "103 kg",
      brakes: "Drum 130 mm / Drum 110 mm",
      gearbox: "4-speed",
      starting: "Self / Kick",
      groundClearance: "168 mm",
    },
  },
  {
    id: "shine125",
    name: "Shine 125",
    category: "motorcycle",
    tagline: "India’s trusted 125cc companion",
    path: "/motorcycle/shine-125",
    colours: [
      colour("Decent Blue Metallic", "#194C75", "motorcycle/shine-125/360/01.png"),
      colour("Matte Axis Gray Metallic", "#545864", "motorcycle/shine-125/Colours/Matte_Axis_Gray_Metallic.png"),
      colour("Pearl Igneous Black", "#282828", "motorcycle/shine-125/Colours/Pearl_Igneous_Black.png"),
      colour("Pearl Siren Blue", "#21222B", "motorcycle/shine-125/Colours/Pearl_Siren_Blue.png"),
      colour("Rebel Red Metallic", "#831F2B", "motorcycle/shine-125/Colours/Rebel_Red_Metallic.png"),
      colour("Geny Gray Metallic", "#585858", "motorcycle/shine-125/Geny_Gray_Metallic.png"),
    ],
    spec: {
      displacement: "123.94 cc",
      torque: "11 Nm @ 6000 rpm",
      fuelTank: "10.5 L",
      kerbWeight: "113 kg",
      brakes: "Disc 240 mm / Drum 130 mm",
      gearbox: "5-speed",
      starting: "Self / Kick",
      groundClearance: "162 mm",
    },
  },
  {
    id: "sp125",
    name: "SP 125",
    category: "motorcycle",
    tagline: "Sporty 125 with smart tech",
    path: "/motorcycle/sp-125",
    colours: [
      colour("Pearl Siren Blue", "#21222B", "motorcycle/sp-125/13.png"),
      colour("Imperial Red Metallic", "#96141b", "motorcycle/sp-125/Colours/Imperial_Red_Metallic_sp125.png"),
      colour("Mat Axis Grey Metallic", "#39383E", "motorcycle/sp-125/Colours/Mat_Axis_Grey_Metallic_sp125.png"),
      colour("Mat Marvel Blue Metallic", "#0666b0", "motorcycle/sp-125/Colours/Mat_Marvel_Blue_Metallic_sp125.png"),
      colour("Pearl Igneous Black", "#111", "motorcycle/sp-125/Colours/Pearl_Igneous_Black_sp125.png"),
    ],
    spec: {
      displacement: "123.94 cc",
      torque: "10.9 Nm @ 6000 rpm",
      power: "8 kW @ 7500 rpm",
      fuelTank: "11 L",
      kerbWeight: "116 kg",
      brakes: "Drum 130 mm / Drum 130 mm",
      gearbox: "5-speed",
      starting: "Self / Kick",
      groundClearance: "160 mm",
    },
  },
  {
    id: "cb125",
    name: "CB125 Hornet",
    category: "motorcycle",
    tag: "New",
    tagline: "Golden USD forks, TFT meter, 1-ch ABS",
    path: "/motorcycle/CB125-Hornet",
    colours: [
      colour("Pearl Siren Blue with Lemon Ice Yellow", "#E1E520", "new_asset_compressed/Redwings/CB125-Hornet/360/1/1.png"),
      colour("Pearl Siren Blue with Sports Red", "#a11a16", "new_asset_compressed/Redwings/CB125-Hornet/360/PEARL-SIREN-BLUE--SPORTS-RED-copy.png"),
      colour("Pearl Igneous Black", "#000000", "new_asset_compressed/Redwings/CB125-Hornet/360/PEARL-IGNEOUS-BLACK-copy.png"),
      colour("Pearl Siren Blue with Athletic Blue Metallic", "#0063ad", "new_asset_compressed/Redwings/CB125-Hornet/360/PEARL-SIREN-BLUEATHLETIC-BLUE-METALLIC-copy.png"),
    ],
    spec: {
      displacement: "123.94 cc",
      torque: "11.2 Nm @ 6000 rpm",
      fuelTank: "12 L",
      kerbWeight: "124 kg",
      brakes: "Disc 240 mm (ABS) / Drum 130 mm",
      gearbox: "5-speed",
      starting: "Self",
      groundClearance: "166 mm",
    },
  },
  {
    id: "sp160",
    name: "SP 160",
    category: "motorcycle",
    tagline: "160cc performance, everyday comfort",
    path: "/motorcycle/sp-160",
    colours: [
      colour("Radiant Red Metallic", "#d10000", "motorcycle/sp-160/360-images/22.png"),
      colour("Pearl Igneous Black", "#1c1d21", "motorcycle/sp-160/Colours/Pearl_Igneous_Black.png"),
      colour("Pearl Deep Ground Gray", "#b3b3b3", "motorcycle/sp-160/Colours/Pearl_Deep_Ground_Gray.png"),
      colour("Athletic Blue Metallic", "#00268C", "motorcycle/sp-160/Colours/Athletic_Blue_Metallic.png"),
    ],
    spec: {
      displacement: "162.71 cc",
      torque: "14.8 Nm @ 5250 rpm",
      fuelTank: "12 L",
      kerbWeight: "138 kg",
      brakes: "Disc 276 mm / Drum 130 mm",
      gearbox: "5-speed",
      starting: "Self",
      groundClearance: "177 mm",
    },
  },
  {
    id: "unicorn",
    name: "Unicorn",
    category: "motorcycle",
    tagline: "The legendary 160cc all-rounder",
    path: "/motorcycle/unicorn",
    colours: [
      colour("Pearl Igneous Black", "#111", "motorcycle/Unicorn/360/1.png"),
      colour("Matt Axis Grey Metallic", "#39383E", "motorcycle/Unicorn/Matt_Axis_Grey_Metallic.png"),
      colour("Radiant Red Metallic", "#96141b", "motorcycle/Unicorn/RADIANT_RED_MET_ALLIC.png"),
    ],
    spec: {
      displacement: "162.71 cc",
      torque: "14.8 Nm @ 5250 rpm",
      fuelTank: "13 L",
      kerbWeight: "139 kg",
      brakes: "Disc 240 mm / Drum 130 mm",
      gearbox: "5-speed",
      starting: "Self / Kick",
      groundClearance: "187 mm",
    },
  },
  {
    id: "hornet2",
    name: "Hornet 2.0",
    category: "motorcycle",
    tagline: "184cc street fighter with golden USD forks",
    path: "/motorcycle/hornet-2-0",
    colours: [
      colour("Athletic Blue Metallic", "#00268C", "motorcycle/Hornet-2/360/01.png"),
      colour("Matte Axis Grey Metallic", "#39383E", "new_asset_compressed/Redwings/hornet-2-0/360/Matte-Axis-Grey-Metallic.png"),
      colour("Pearl Igneous Black", "#282828", "new_asset_compressed/Redwings/hornet-2-0/360/Pearl-Igneous-Black.png"),
      colour("Radiant Red Metallic", "#831F2B", "new_asset_compressed/Redwings/hornet-2-0/360/Radiant-Red-Metallic.png"),
    ],
    spec: {
      displacement: "184.40 cc",
      torque: "15.7 Nm @ 6000 rpm",
      power: "12.5 kW @ 8500 rpm",
      fuelTank: "12 L",
      kerbWeight: "142 kg",
      brakes: "Disc 276 mm / Disc 220 mm",
      gearbox: "5-speed",
      starting: "Self",
      groundClearance: "168 mm",
    },
  },
  {
    id: "nx200",
    name: "NX200",
    category: "motorcycle",
    tagline: "Adventure-styled 184cc for city and beyond",
    path: "/motorcycle/nx200",
    colours: [
      colour("Radiant Red Metallic", "#BA1D2E", "motorcycle/nx200/nx200-360/01.png"),
      colour("Athletic Blue Metallic", "#194C75", "motorcycle/nx200/Colours/Decent_Blue_Metallic.png"),
      colour("Pearl Igneous Black", "#111", "motorcycle/nx200/Colours/Pearl_Nightstar_Black.png"),
    ],
    spec: {
      displacement: "184.4 cc",
      torque: "15.7 Nm @ 6000 rpm",
      power: "12.5 kW @ 8500 rpm",
      fuelTank: "12 L",
      kerbWeight: "148 kg",
      brakes: "Disc 276 mm / Disc 220 mm",
      gearbox: "5-speed",
      starting: "Self",
      groundClearance: "167 mm",
    },
  },
  {
    id: "dio110",
    name: "Dio 110",
    category: "scooter",
    tagline: "Sporty, stylish and full of fun",
    path: "/scooter/dio-110",
    colours: [
      colour("Imperial Red Metallic", "#96141b", "scooter/dio-110/dio110-360/22.png"),
      colour("Mat Axis Gray Metallic", "#39383E", "scooter/dio-110/colors/matte-axis-grey-metallic.png"),
      colour("Mat Marvel Blue", "#0666b0", "scooter/dio-110/colors/matte-marvel-blue-metallic_25.png"),
      colour("Pearl Igneous Black", "#282828", "scooter/dio-110/colors/pearl-igneous-black.png"),
      colour("Pearl Igneous Black + Pearl Deep Ground Gray", "#A39CAF", "scooter/dio-110/colors/pearl-igneous-black-deep-ground-grey.png"),
    ],
    spec: {
      displacement: "109.51 cc",
      torque: "9.03 Nm @ 5500 rpm",
      power: "5.85 kW @ 8000 rpm",
      fuelTank: "5.3 L",
      kerbWeight: "106 kg",
      brakes: "Drum 130 mm / Drum 130 mm",
      starting: "Self / Kick",
      groundClearance: "160 mm",
    },
  },
  {
    id: "dio125",
    name: "Dio 125",
    category: "scooter",
    tag: "New",
    tagline: "TFT meter, RoadSync & H-Smart key",
    path: "/scooter/dio-125",
    colours: [
      colour("Pearl Deep Ground Gray (Emblem)", "#adadad", "new_asset_compressed/Scooter/360_images/17.png"),
      colour("Mat Marvel Blue Metallic", "#0065ac", "scooter/dio125/color/dio125_HSmart-5.png"),
      colour("Imperial Red", "#a62d30", "scooter/dio125/color/dio125_HSmart-3.png"),
      colour("Pearl Deep Ground Gray (Stripe)", "#afb0ae", "scooter/dio125/color/dio125_HSmart-2.png"),
      colour("Pearl Sports Yellow", "#e5b71e", "scooter/dio125/color/dio125_HSmart-4.png"),
      colour("Pearl Igneous Black", "#282828", "scooter/dio125/color/dio125_HSmart-6.png"),
    ],
    spec: {
      displacement: "123.92 cc",
      torque: "10.5 Nm @ 5000 rpm",
      power: "6.11 kW @ 6500 rpm",
      fuelTank: "5.3 L",
      kerbWeight: "105 kg",
      brakes: "Disc 190 mm / Drum 130 mm",
      starting: "Self / Kick",
      groundClearance: "171 mm",
    },
  },
  {
    id: "activa110",
    name: "Activa 110",
    category: "scooter",
    tagline: "India’s favourite family scooter",
    path: "/scooter/activa110",
    colours: [
      colour("Decent Blue Metallic", "#194C75", "scooter/Activa-110/22.png"),
      colour("Mat Axis Gray Metallic", "#39383E", "scooter/Activa-110/360-color-images/Mat_Axis_Gray_Metallic.png"),
      colour("Pearl Igneous Black", "#282828", "scooter/Activa-110/360-color-images/Pearl_Igneous_Black.png"),
      colour("Pearl Precious White", "#EDEDED", "scooter/Activa-110/360-color-images/Pearl_Precious_White.png"),
      colour("Pearl Siren Blue", "#21222B", "scooter/Activa-110/360-color-images/Pearl_Siren_Blue.png"),
      colour("Rebel Red Metallic", "#831F2B", "scooter/Activa-110/360-color-images/Rebel_Red_Metallic.png"),
    ],
    spec: {
      displacement: "109.51 cc",
      torque: "9.05 Nm @ 5500 rpm",
      fuelTank: "5.3 L",
      kerbWeight: "106 kg",
      brakes: "Drum 130 mm / Drum 130 mm",
      starting: "Self / Kick",
      groundClearance: "162 mm",
    },
  },
  {
    id: "activa125",
    name: "Activa 125",
    category: "scooter",
    tagline: "Smart TFT screen, RoadSync & Smart Key",
    path: "/scooter/activa125",
    colours: [
      colour("Rebel Red Metallic", "#BA1D2E", "scooter/activa-125/activa125-360/10.png"),
      colour("Mat Axis Gray Metallic", "#39383E", "scooter/activa-125/Colours/Mat_Axis_Gray_Metallic_Activa125_OBD2B.png"),
      colour("Pearl Deep Ground Gray", "#b3b3b3", "scooter/activa-125/Colours/Pearl_Deep_Ground_Gray_Activa125_OBD2B.png"),
      colour("Pearl Igneous Black", "#282828", "scooter/activa-125/Colours/Pearl_Igneous_Black_Activa125_OBD2B.png"),
      colour("Pearl Precious White", "#EDEDED", "scooter/activa-125/Colours/Pearl_Precious_White_Activa125_OBD2B.png"),
      colour("Pearl Siren Blue", "#21222B", "scooter/activa-125/Colours/Pearl_Siren_Blue_Activa125_OBD2B.png"),
    ],
    spec: {
      displacement: "123.92 cc",
      torque: "10.5 Nm @ 5000 rpm",
      fuelTank: "5.3 L",
      kerbWeight: "107 kg",
      brakes: "Disc 190 mm / Drum 130 mm",
      starting: "Self / Kick",
      groundClearance: "162 mm",
    },
  },
]

export const CATEGORY_LABELS: Record<ModelCategory, string> = {
  motorcycle: "Motorcycle",
  scooter: "Scooter",
}

export type CategoryPage = {
  category: ModelCategory
  href: `/${string}`
  title: string
  description: string
  coverModelId: string
}

export const CATEGORY_PAGES: Record<ModelCategory, CategoryPage> = {
  motorcycle: {
    category: "motorcycle",
    href: "/motorcycles",
    title: "Motorcycles",
    description:
      "From everyday 100cc commuters to the NX200 adventure tourer, every Honda motorcycle here is available at our Domjur showroom.",
    coverModelId: "hornet2",
  },
  scooter: {
    category: "scooter",
    href: "/scooters",
    title: "Scooters",
    description:
      "Activa and Dio, in 110cc and 125cc. Every Honda scooter here is available at our Domjur showroom.",
    coverModelId: "activa110",
  },
}

export const FEATURED_MODEL_IDS = ["shine100dx", "cb125", "activa125", "dio125"]

export function getModel(id: string): HondaModel | undefined {
  return MODELS.find((model) => model.id === id)
}

export function getFeaturedModels(): HondaModel[] {
  return FEATURED_MODEL_IDS.flatMap((id) => getModel(id) ?? [])
}

export function getModelsByCategory(category: ModelCategory): HondaModel[] {
  return MODELS.filter((model) => model.category === category)
}

export function getModelImageAlt(model: HondaModel, colour: ModelColour) {
  return `Honda ${model.name} in ${colour.name}`
}

export function getSpecHighlights(spec: ModelSpec) {
  return [
    { value: spec.displacement.replace(" cc", ""), label: "cc" },
    { value: spec.torque.split(" @")[0].replace(" Nm", ""), label: "Nm" },
    { value: spec.fuelTank.replace(" L", ""), label: "Litre tank" },
  ]
}

export function getSpecRows(spec: ModelSpec) {
  const rows: [label: string, value: string | undefined][] = [
    ["Engine displacement", spec.displacement],
    ["Max power", spec.power],
    ["Max torque", spec.torque],
    ["Gearbox", spec.gearbox],
    ["Starting", spec.starting],
    ["Brakes (front / rear)", spec.brakes],
    ["Fuel tank", spec.fuelTank],
    ["Kerb weight", spec.kerbWeight],
    ["Ground clearance", spec.groundClearance],
  ]

  return rows.flatMap(([label, value]) => (value ? [{ label, value }] : []))
}
