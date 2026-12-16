"use client";

import { useState } from "react";

import {
  fieldControlClass,
  fieldErrorId,
  FormField,
} from "@/components/enquiry/form-field";
import { ModelSelect } from "@/components/enquiry/model-select";
import { useShowroom } from "@/components/providers/showroom-provider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import {
  buildEnquiryWhatsAppUrl,
  ENQUIRY_TYPES,
  getFieldError,
  validateEnquiry,
  VEHICLE_TYPES,
  type EnquiryError,
  type EnquiryField,
  type EnquiryType,
} from "@/lib/enquiry";
import { getModel, type ModelCategory } from "@/lib/models";
import { cn } from "@/lib/utils";

const FIELD_IDS: Record<EnquiryField, string> = {
  name: "enquiry-name",
  phone: "enquiry-phone",
  category: "enquiry-type",
  modelId: "enquiry-model",
};

export function EnquiryForm({ className }: { className?: string }) {
  const { enquiry, prefillEnquiry } = useShowroom();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [chosenCategory, setChosenCategory] = useState<ModelCategory | "">("");
  const category = getModel(enquiry.modelId)?.category ?? chosenCategory;
  const [error, setError] = useState<EnquiryError | null>(null);
  const values = { ...enquiry, name, phone, category, message };

  // Clear the error as soon as the field it points at becomes valid, whether
  // the user fixed it here or it was prefilled from elsewhere on the page.
  if (error && !getFieldError(error.field, values)) {
    setError(null);
  }

  // Re-check on every render so the message tracks what the user is typing
  // (e.g. "too short" becomes "must start with 6–9") until it clears.
  const errorFor = (field: EnquiryField) =>
    error?.field === field
      ? (getFieldError(field, values) ?? undefined)
      : undefined;

  const invalidProps = (field: EnquiryField) =>
    error?.field === field
      ? {
          "aria-invalid": true,
          "aria-describedby": fieldErrorId(FIELD_IDS[field]),
        }
      : {};

  const handleCategoryChange = (next: ModelCategory) => {
    setChosenCategory(next);
    if (next !== category) prefillEnquiry({ modelId: "" });
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationError = validateEnquiry(values);
    setError(validationError);

    if (validationError) {
      document.getElementById(FIELD_IDS[validationError.field])?.focus();
      return;
    }
    window.open(buildEnquiryWhatsAppUrl(values), "_blank", "noopener");
  };

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className={cn(
        "rounded-lg bg-background p-5.5 text-foreground shadow-[0_20px_50px_rgba(0,0,0,0.35)] sm:p-7.5",
        className,
      )}
    >
      <h3 className="mb-1 font-heading text-[28px] font-bold uppercase">
        Send an enquiry
      </h3>
      <p className="mb-4.5 text-sm text-muted-foreground">
        Your enquiry opens in WhatsApp, ready to send to our team.
      </p>

      <ToggleGroup
        type="single"
        aria-label="Enquiry type"
        value={enquiry.type}
        onValueChange={(type) =>
          type && prefillEnquiry({ type: type as EnquiryType })
        }
        className="mb-4 flex-wrap"
      >
        {ENQUIRY_TYPES.map((option) => (
          <ToggleGroupItem
            key={option.value}
            value={option.value}
            className="h-auto rounded-full border-[1.5px] border-border px-4 py-2 font-semibold data-[state=on]:border-primary data-[state=on]:bg-primary data-[state=on]:text-primary-foreground"
          >
            {option.label}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>

      <div className="grid gap-x-3.5 sm:grid-cols-2">
        <FormField
          id={FIELD_IDS.name}
          label="Full name"
          error={errorFor("name")}
        >
          <Input
            id={FIELD_IDS.name}
            autoComplete="name"
            placeholder="Your name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            {...invalidProps("name")}
            className={cn(fieldControlClass, "h-11")}
          />
        </FormField>
        <FormField
          id={FIELD_IDS.phone}
          label="Mobile number"
          error={errorFor("phone")}
        >
          <Input
            id={FIELD_IDS.phone}
            type="tel"
            inputMode="numeric"
            autoComplete="tel"
            placeholder="10-digit mobile"
            maxLength={16}
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            {...invalidProps("phone")}
            className={cn(fieldControlClass, "h-11")}
          />
        </FormField>
      </div>

      <div className="grid gap-x-3.5 sm:grid-cols-2">
        <FormField
          id={FIELD_IDS.category}
          label="Type"
          error={errorFor("category")}
        >
          <Select value={category} onValueChange={handleCategoryChange}>
            <SelectTrigger
              id={FIELD_IDS.category}
              {...invalidProps("category")}
              className={cn(fieldControlClass, "h-11 w-full")}
            >
              <SelectValue placeholder="Select a type" />
            </SelectTrigger>
            <SelectContent position="popper">
              {VEHICLE_TYPES.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </FormField>
        <FormField
          id={FIELD_IDS.modelId}
          label="Model"
          error={errorFor("modelId")}
        >
          <ModelSelect
            id={FIELD_IDS.modelId}
            category={category}
            value={enquiry.modelId}
            onValueChange={(modelId) => {
              setChosenCategory(category);
              prefillEnquiry({ modelId });
            }}
            {...invalidProps("modelId")}
          />
        </FormField>
      </div>

      <FormField id="enquiry-message" label="Message (optional)">
        <Textarea
          id="enquiry-message"
          placeholder="Preferred colour, date for test ride, exchange of old vehicle…"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          className={cn(fieldControlClass, "min-h-17.5 py-2.5")}
        />
      </FormField>

      <Button type="submit" size="pill" className="mt-1 h-12 w-full text-base">
        Send on WhatsApp
      </Button>
    </form>
  );
}
