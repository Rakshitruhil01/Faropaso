/**
 * Copy for the contact route (/talk, Onda design). Success steps and the delivery/failure messages stay in
 * enquiry.ts (shared with the API); this file holds what is specific to this page's layout. Rules from
 * Faropaso-Cursor-Brief.md apply: no invented clients, testimonials or metrics, no contact details until approved.
 */
export const talkContent = {
  heading: "Let’s build something new",
  directMail: "Prefer direct mail?",
  backHome: "Back to the site",
  skip: "Skip to the form",

  feed: {
    label: "What teams say",
    stepsLabel: "What happens next",
    step: "Step",
    previewNote: "Layout preview: invented names and quotes. Hidden at launch until real quotes are approved",
  },

  form: {
    firstName: "First name",
    lastName: "Last name",
    email: "Company email",
    phone: "Phone number",
    phoneCode: "Country code",
    project: "About project",
    projectPlaceholder: "What are you working on, and how can we help? A few sentences are enough.",
    budget: "What is your budget?",
    submit: "Send a message",
    privacyBefore: "By submitting this form, I agree to the ",
    privacyLink: { label: "Privacy Policy", href: "/privacy" },
    privacyAfter: " and consent to email, phone or SMS follow-up regarding my inquiry.",
    errors: {
      firstName: "Please, enter your first name",
      lastName: "Please, enter your last name",
      email: "Please, enter a valid email",
      project: "Please, tell us about your project",
      budget: "Please, specify your budget",
    },
    scopeTitle: "Scope from the estimator",
    scopeClear: "Remove",
    another: "Send another message",
    home: "Back to the site",
  },
} as const;

/** Country codes offered next to the phone number. India first because it is the default. */
export const dialCodes = [
  { code: "+91", label: "India" },
  { code: "+1", label: "United States / Canada" },
  { code: "+44", label: "United Kingdom" },
  { code: "+971", label: "United Arab Emirates" },
  { code: "+61", label: "Australia" },
  { code: "+65", label: "Singapore" },
  { code: "+49", label: "Germany" },
  { code: "+33", label: "France" },
  { code: "+31", label: "Netherlands" },
  { code: "+34", label: "Spain" },
  { code: "+39", label: "Italy" },
  { code: "+966", label: "Saudi Arabia" },
  { code: "+974", label: "Qatar" },
  { code: "+27", label: "South Africa" },
  { code: "+55", label: "Brazil" },
  { code: "+81", label: "Japan" },
  { code: "+82", label: "South Korea" },
  { code: "+852", label: "Hong Kong" },
  { code: "+64", label: "New Zealand" },
  { code: "+353", label: "Ireland" },
] as const;
