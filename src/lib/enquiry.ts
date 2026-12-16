import { CATEGORY_LABELS, getModel, type ModelCategory } from "@/lib/models";
import { WHATSAPP_URL } from "@/lib/site";

export const ENQUIRY_TYPES = [
  { value: "Test Ride", label: "Test Ride" },
  { value: "Price Quote", label: "Price Quote" },
  { value: "Service Booking", label: "Service" },
  { value: "Finance", label: "Finance" },
] as const;

export type EnquiryType = (typeof ENQUIRY_TYPES)[number]["value"];

export const VEHICLE_TYPES: { value: ModelCategory; label: string }[] = [
  { value: "motorcycle", label: "Motorcycles" },
  { value: "scooter", label: "Scooters" },
];

export const OTHER_MODEL = "other";

export type EnquiryValues = {
  type: EnquiryType;
  name: string;
  phone: string;
  category: ModelCategory | "";
  modelId: string;
  message: string;
};

export type EnquiryField = "name" | "phone" | "category" | "modelId";

export type EnquiryError = { field: EnquiryField; message: string };

export function normalisePhone(phone: string) {
  return phone
    .replace(/[\s().-]/g, "")
    .replace(/^(?:\+91|0091|91(?=\d{10}$)|0(?=\d{10}$))/, "");
}

function getPhoneError(phone: string): string | null {
  if (!phone.trim()) return "Please enter your mobile number.";

  const local = normalisePhone(phone);
  if (local.startsWith("+"))
    return "Please enter an Indian mobile number (+91).";
  if (!/^\d+$/.test(local)) return "Mobile number can only contain digits.";
  if (local.length < 10) return "Mobile number is too short. Enter 10 digits.";
  if (local.length > 10) return "Mobile number is too long. Enter 10 digits.";
  if (!/^[6-9]/.test(local))
    return "Mobile number must start with 6, 7, 8 or 9.";
  return null;
}

function getModelLabel(modelId: string, category: ModelCategory | "" = "") {
  if (modelId === OTHER_MODEL) {
    return category
      ? `Not sure yet (${CATEGORY_LABELS[category]})`
      : "Not sure yet";
  }
  const model = getModel(modelId);
  return model ? `Honda ${model.name}` : "";
}

const FIELD_ORDER: EnquiryField[] = ["name", "phone", "category", "modelId"];

export function getFieldError(
  field: EnquiryField,
  values: EnquiryValues,
): string | null {
  const hasModel =
    Boolean(getModelLabel(values.modelId)) || values.type === "Service Booking";

  switch (field) {
    case "name":
      return values.name.trim() ? null : "Please enter your name.";
    case "phone":
      return getPhoneError(values.phone);
    case "category":
      return hasModel || values.category ? null : "Please choose a type.";
    case "modelId":
      return hasModel || !values.category ? null : "Please choose a model.";
  }
}

export function validateEnquiry(values: EnquiryValues): EnquiryError | null {
  for (const field of FIELD_ORDER) {
    const message = getFieldError(field, values);
    if (message) return { field, message };
  }
  return null;
}

export function buildEnquiryWhatsAppUrl(values: EnquiryValues) {
  const model = getModelLabel(values.modelId, values.category);
  const message = values.message.trim();

  const details = [
    `Enquiry: ${values.type}`,
    `Name: ${values.name.trim()}`,
    `Mobile: ${normalisePhone(values.phone)}`,
    model && `Model: ${model}`,
    message && `Message: ${message}`,
  ].filter(Boolean);

  const text = ["Hello Shree Ganesh Honda,", "", ...details].join("\n");
  return `${WHATSAPP_URL}?text=${encodeURIComponent(text)}`;
}
