import { getModel } from "@/lib/models"
import { WHATSAPP_URL } from "@/lib/site"

export const ENQUIRY_TYPES = [
  { value: "Test Ride", label: "Test Ride" },
  { value: "Price Quote", label: "Price Quote" },
  { value: "Service Booking", label: "Service" },
  { value: "Finance", label: "Finance" },
] as const

export type EnquiryType = (typeof ENQUIRY_TYPES)[number]["value"]

export const OTHER_MODEL = "other"

export type EnquiryValues = {
  type: EnquiryType
  name: string
  phone: string
  modelId: string
  message: string
}

export type EnquiryField = "name" | "phone" | "modelId"

export type EnquiryError = { field: EnquiryField; message: string }

export function normalisePhone(phone: string) {
  return phone.replace(/\D/g, "").slice(-10)
}

function getModelLabel(modelId: string) {
  if (modelId === OTHER_MODEL) return "Not sure yet"
  const model = getModel(modelId)
  return model ? `Honda ${model.name}` : ""
}

export function validateEnquiry(values: EnquiryValues): EnquiryError | null {
  if (!values.name.trim()) {
    return { field: "name", message: "Please enter your name." }
  }
  if (!/^[6-9]\d{9}$/.test(normalisePhone(values.phone))) {
    return { field: "phone", message: "Please enter a valid 10-digit mobile number." }
  }
  if (!getModelLabel(values.modelId) && values.type !== "Service Booking") {
    return { field: "modelId", message: "Please choose a model." }
  }
  return null
}

export function buildEnquiryWhatsAppUrl(values: EnquiryValues) {
  const model = getModelLabel(values.modelId)
  const message = values.message.trim()

  const details = [
    `Enquiry: ${values.type}`,
    `Name: ${values.name.trim()}`,
    `Mobile: ${normalisePhone(values.phone)}`,
    model && `Model: ${model}`,
    message && `Message: ${message}`,
  ].filter(Boolean)

  const text = ["Hello Shree Ganesh Honda,", "", ...details].join("\n")
  return `${WHATSAPP_URL}?text=${encodeURIComponent(text)}`
}
