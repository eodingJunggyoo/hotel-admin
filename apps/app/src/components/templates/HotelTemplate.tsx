"use client";

import { type HotelContentFormData } from "@/lib/form-schema";
import { SignatureTemplate } from "./SignatureTemplate";
import { ModernTemplate } from "./ModernTemplate";

interface HotelTemplateProps {
  data: HotelContentFormData;
  template: "signature" | "modern";
}

export function HotelTemplate({ data, template }: HotelTemplateProps) {
  switch (template) {
    case "signature":
      return <SignatureTemplate data={data} />;
    case "modern":
      return <ModernTemplate data={data} />;
    default:
      return <SignatureTemplate data={data} />;
  }
}
