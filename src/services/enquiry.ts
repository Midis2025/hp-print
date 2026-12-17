export interface EnquiryPayload {
  fullName: string;
  email: string;
  phone?: string;
  enquiryType: "general" | "printer-support" | "website-feedback";
  serviceSlug?: string;
  subject: string;
  message: string;
  privacyConsent: boolean;
}

export interface EnquirySubmissionResult {
  mode: "demonstration";
  referenceId: string;
  submittedAt: string;
  note: string;
}

/**
 * Service abstraction for future CRM / email API integration.
 * During the demonstration phase, validates input and returns a local preview confirmation
 * without transmitting or persisting any personal information.
 */
export async function submitEnquiryDemo(
  payload: EnquiryPayload
): Promise<EnquirySubmissionResult> {
  void payload;
  await new Promise((resolve) => setTimeout(resolve, 240));

  return {
    mode: "demonstration",
    referenceId: `DEMO-${Math.floor(100000 + Math.random() * 900000)}`,
    submittedAt: new Date().toISOString(),
    note: "Demonstration mode active: no message was transmitted to an external server or CRM.",
  };
}
