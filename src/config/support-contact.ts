/**
 * Toll-free technical support contact: the single place to configure it.
 *
 * When the client supplies the verified number, fill in all three values below.
 * Every placement on the site (announcement bar, mobile menu, hero, contact page,
 * service pages, support request page, footer and the mobile call bar) reads from
 * here, so no page or component needs editing.
 *
 *   tollFreeNumber     International format used for the tel: link, digits only
 *                      after the plus sign, e.g. "+1" followed by the ten-digit number.
 *   tollFreeDisplay    The same number formatted for people to read.
 *   isTollFreeVerified Set to true only once the client has confirmed the number.
 *   supportHours       Confirmed phone support hours, or null to show none.
 *
 * Until all of number, display and verified are set, the site shows
 * "Toll-Free Number Coming Soon" and renders no telephone links or call buttons.
 */
export const supportContact = {
  tollFreeNumber: null as string | null,
  tollFreeDisplay: null as string | null,
  isTollFreeVerified: false,
  supportHours: null as string | null,
};

export const tollFreeCopy = {
  label: "Toll-Free Support",
  brandedLabel: "HP-Print Toll-Free Support",
  heading: "Toll-Free Technical Support",
  callAction: "Call Toll-Free Support",
  comingSoon: "Coming Soon",
  placeholder: "Toll-Free Number Coming Soon",
  description:
    "Contact our independent printer support service for assistance with printer setup, connectivity and troubleshooting.",
} as const;

export interface TollFreeState {
  /** True only when a verified, well-formed number and its display text are configured. */
  isActive: boolean;
  /** tel: destination, present only when active. */
  telHref: string | null;
  /** Human-readable number, present only when active. */
  display: string | null;
  /** Confirmed support hours, or null. */
  hours: string | null;
}

const E164_PATTERN = /^\+[1-9]\d{6,14}$/;

export function getTollFreeState(): TollFreeState {
  const number = supportContact.tollFreeNumber?.trim() ?? "";
  const display = supportContact.tollFreeDisplay?.trim() ?? "";
  const isActive =
    supportContact.isTollFreeVerified && E164_PATTERN.test(number) && display.length > 0;

  return {
    isActive,
    telHref: isActive ? `tel:${number}` : null,
    display: isActive ? display : null,
    hours: supportContact.supportHours?.trim() || null,
  };
}
