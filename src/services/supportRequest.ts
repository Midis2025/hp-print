import type { SupportCategorySlug } from "@/types";

export const operatingSystemOptions = [
  "Windows",
  "macOS",
  "Linux",
  "Android",
  "iOS",
  "Other",
] as const;

export const connectionTypeOptions = ["USB", "Wi-Fi", "Ethernet", "Not sure"] as const;

export const contactMethodOptions = ["Email", "Phone"] as const;

export type IssueCategoryValue = SupportCategorySlug | "other";

export interface SupportRequestPayload {
  fullName: string;
  email: string;
  phone?: string;
  printerManufacturer: string;
  printerModel?: string;
  operatingSystem: (typeof operatingSystemOptions)[number];
  connectionType: (typeof connectionTypeOptions)[number];
  issueCategory: IssueCategoryValue;
  relatedServiceSlug?: string;
  description: string;
  preferredContactMethod: (typeof contactMethodOptions)[number];
  privacyConsent: boolean;
}

export interface SupportRequestResult {
  mode: "demonstration";
  delivered: false;
  previewReference: string;
  validatedAt: string;
  note: string;
}

/**
 * Service abstraction for a future CRM, email or ticketing integration.
 *
 * Demonstration phase: the payload is validated by the caller and then discarded here.
 * Nothing is transmitted, logged or persisted, and the result says so explicitly
 * (`delivered: false`). To go live, replace the body with a call to a server action or
 * API route and return the real ticket reference.
 */
export async function submitSupportRequestDemo(
  payload: SupportRequestPayload
): Promise<SupportRequestResult> {
  void payload;
  await new Promise((resolve) => setTimeout(resolve, 240));

  return {
    mode: "demonstration",
    delivered: false,
    previewReference: `DEMO-PREVIEW-${Math.floor(10000 + Math.random() * 90000)}`,
    validatedAt: new Date().toISOString(),
    note: "Demonstration mode: no support backend is connected, so this request was not sent to anyone.",
  };
}
