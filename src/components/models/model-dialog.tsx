"use client";

import { useRef, useState } from "react";
import { XIcon } from "lucide-react";

import { ColourSwatches } from "@/components/models/colour-swatches";
import { ModelPhoto } from "@/components/models/model-photo";
import { SpecTable } from "@/components/models/spec-table";
import { useShowroom } from "@/components/providers/showroom-provider";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import type { EnquiryType } from "@/lib/enquiry";
import { CATEGORY_LABELS, getModel, type HondaModel } from "@/lib/models";
import { SITE } from "@/lib/site";

type ModelDetailsProps = {
  model: HondaModel;
  initialColourIndex: number;
  onEnquire: (type: EnquiryType) => void;
};

function ModelDetails({
  model,
  initialColourIndex,
  onEnquire,
}: ModelDetailsProps) {
  const [colourIndex, setColourIndex] = useState(initialColourIndex);
  const colour = model.colours[colourIndex];

  return (
    <>
      <div className="flex flex-col items-center justify-center bg-showroom px-5 pt-12 pb-5 sm:px-6 sm:pt-14 sm:pb-6 lg:row-span-2 lg:pt-10">
        <div className="relative aspect-4/3 max-h-[min(26rem,40dvh)] w-full lg:max-h-105">
          <ModelPhoto
            model={model}
            colour={colour}
            sizes="(max-width: 1024px) 92vw, 560px"
          />
        </div>
        <ColourSwatches
          colours={model.colours}
          selectedIndex={colourIndex}
          onSelect={setColourIndex}
          size="md"
          className="mt-4 justify-center sm:mt-4.5"
        />
        <p className="mt-2.5 text-center font-semibold text-foreground/80 sm:mt-3">
          {colour.name}
        </p>
      </div>

      <div className="px-5 pt-6 sm:px-8 sm:pt-10">
        <p className="text-sm font-bold tracking-[0.12em] text-primary uppercase">
          {CATEGORY_LABELS[model.category]}
        </p>
        <DialogTitle className="font-heading text-[32px] leading-none font-bold uppercase sm:text-[40px]">
          Honda {model.name}
        </DialogTitle>
        <DialogDescription className="mt-1.5 text-[15px] sm:text-base">
          {model.tagline}
        </DialogDescription>

        <SpecTable spec={model.spec} />

        {/* <p className="mt-4 text-xs text-muted-foreground">
          <a href={SITE.hondaUrl + model.path} target="_blank" rel="noopener" className="underline">
            See full features on honda2wheelersindia.com ↗
          </a>
        </p> */}
      </div>

      <div className="sticky bottom-0 flex items-start gap-2 border-t bg-background px-4 py-3 sm:gap-2.5 sm:px-8 sm:py-3.5 lg:static lg:border-t-0 lg:pt-0 lg:pb-8">
        <Button
          size="pill"
          className="min-w-0 flex-1 px-3 sm:px-6"
          onClick={() => onEnquire("Test Ride")}
        >
          Book Test Ride
        </Button>
        <Button
          variant="ink"
          size="pill"
          className="min-w-0 flex-1 px-3 sm:px-6"
          onClick={() => onEnquire("Price Quote")}
        >
          Get Price
        </Button>
      </div>
    </>
  );
}

export function ModelDialog() {
  const { modelDialog, closeModel, prefillEnquiry } = useShowroom();
  const model = modelDialog.modelId ? getModel(modelDialog.modelId) : undefined;
  const scrollToEnquiryOnClose = useRef(false);

  const handleEnquire = (type: EnquiryType) => {
    if (!model) return;
    prefillEnquiry({ modelId: model.id, type });
    scrollToEnquiryOnClose.current = true;
    closeModel();
  };

  // Radix's focus return would scroll back to the trigger; go to the form instead.
  const handleCloseAutoFocus = (event: Event) => {
    if (!scrollToEnquiryOnClose.current) return;
    scrollToEnquiryOnClose.current = false;
    event.preventDefault();
    document.getElementById("enquire")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <Dialog
      open={modelDialog.open}
      onOpenChange={(open) => !open && closeModel()}
    >
      {model && (
        <DialogContent
          showCloseButton={false}
          onCloseAutoFocus={handleCloseAutoFocus}
          className="flex max-h-[92dvh] max-w-[calc(100%-1.5rem)] flex-col gap-0 overflow-hidden rounded-lg p-0 sm:max-w-[min(1040px,calc(100%-3rem))]"
        >
          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain lg:grid lg:grid-cols-[1.15fr_1fr] lg:grid-rows-[auto_1fr]">
            <ModelDetails
              key={model.id}
              model={model}
              initialColourIndex={modelDialog.colourIndex}
              onEnquire={handleEnquire}
            />
          </div>
          <DialogClose asChild>
            <Button
              variant="ghost"
              size="icon-lg"
              className="absolute top-2.5 right-2.5 rounded-full bg-background/80 shadow-sm backdrop-blur-sm hover:bg-background"
            >
              <XIcon className="size-5" />
              <span className="sr-only">Close</span>
            </Button>
          </DialogClose>
        </DialogContent>
      )}
    </Dialog>
  );
}
