export const ENQUIRY_TYPES = ["agency-implementation", "founder-launch", "not-sure"] as const;
export type EnquiryType = (typeof ENQUIRY_TYPES)[number];

export interface EnquiryInput {
  name: string;
  email: string;
  message: string;
  /** Company, site or Figma link. */
  reference: string;
  projectType: EnquiryType | "";
  /** YYYY-MM-DD or empty. */
  deadline: string;
  /** Optional plain-text scope summary prefilled by the estimator (task 015). */
  scope: string;
  /** Optional, with the country code ("+91 81234 56789"). */
  phone: string;
  /** One of BUDGET_OPTIONS, or empty. */
  budget: string;
}

export interface EnquiryAttribution {
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
  utmTerm: string;
  utmContent: string;
  /** Referrer hostname only. */
  referrer: string;
}

export type FieldKey = keyof EnquiryInput;
export type FieldErrors = Partial<Record<FieldKey, string>>;

export const LIMITS = { name: 100, email: 254, message: 3000, reference: 300, minMessage: 10, scope: 2000, phone: 32 } as const;

/**
 * Budget bands offered on the contact form. Ranges only, no prices for our work. The value is what is stored and
 * emailed; the label is what the visitor sees.
 */
export const BUDGET_OPTIONS = [
  { value: "under-5k", label: "Under $5,000" },
  { value: "5k-15k", label: "$5,000 to $15,000" },
  { value: "15k-40k", label: "$15,000 to $40,000" },
  { value: "40k-plus", label: "$40,000 and above" },
  { value: "not-sure", label: "Not sure yet" },
] as const;
export const BUDGET_VALUES: readonly string[] = BUDGET_OPTIONS.map((b) => b.value);
