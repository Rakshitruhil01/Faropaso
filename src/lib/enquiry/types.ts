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

export const LIMITS = { name: 100, email: 254, message: 3000, reference: 300, minMessage: 10, scope: 2000 } as const;
