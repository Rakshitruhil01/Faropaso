/**
 * Scope estimator copy and options. Edit copy here.
 * No prices, no durations per option: the estimator only builds a scope summary
 * that Rakshit reviews. Option `value` numbers are part of the short handoff code
 * (see src/components/estimator/handoff.ts); do not renumber published values.
 */

export interface EstimatorOption {
  value: number;
  label: string;
  /** Text used in the plain-text summary. */
  summary: string;
}

export interface EstimatorChoiceGroup {
  key: "pages" | "cms" | "forms" | "migration";
  legend: string;
  hint: string;
  options: EstimatorOption[];
}

export interface EstimatorChecklistGroup {
  key: "integrations";
  legend: string;
  hint: string;
  /** `value` is a bit flag (1, 2, 4, 8). */
  options: EstimatorOption[];
}

export const estimatorContent = {
  id: "estimator",
  eyebrow: "Scope estimator",
  title: "Sketch your scope before you write the brief.",
  intro:
    "Tick what applies. You get a plain-text scope summary to paste or carry into the brief. It shows no price: we review the scope and confirm the estimate.",
  groups: [
    {
      key: "pages",
      legend: "Pages",
      hint: "How many pages should we build?",
      options: [
        { value: 1, label: "One landing page", summary: "One landing page" },
        { value: 2, label: "A small site, 2 to 5 pages", summary: "Small site, 2 to 5 pages" },
        { value: 3, label: "A product website, 6 to 10 pages", summary: "Product website, 6 to 10 pages" },
        { value: 4, label: "More than 10 pages", summary: "More than 10 pages" },
      ],
    },
    {
      key: "cms",
      legend: "Editing and CMS",
      hint: "Who changes content after launch?",
      options: [
        { value: 0, label: "No CMS, content lives in the code", summary: "No CMS" },
        { value: 1, label: "Light editing of a few text blocks", summary: "Light editing of a few text blocks" },
        { value: 2, label: "A CMS or editor for pages and content", summary: "CMS or editor for pages and content" },
      ],
    },
    {
      key: "forms",
      legend: "Forms",
      hint: "What should a visitor be able to submit?",
      options: [
        { value: 0, label: "No form", summary: "No form" },
        { value: 1, label: "One form to one existing destination", summary: "One form to one existing destination" },
        { value: 2, label: "More than one form or several destinations", summary: "More than one form or several destinations" },
      ],
    },
    {
      key: "migration",
      legend: "Migration",
      hint: "Is there an existing site to move?",
      options: [
        { value: 0, label: "No, this is a new site", summary: "New site, no migration" },
        { value: 1, label: "Move content from an existing site", summary: "Content moves from an existing site" },
        { value: 2, label: "Move content and keep existing URLs working", summary: "Content moves and existing URLs need to keep working" },
      ],
    },
  ] as EstimatorChoiceGroup[],
  integrations: {
    key: "integrations",
    legend: "Integrations",
    hint: "Tick all that apply.",
    options: [
      { value: 1, label: "One analytics event", summary: "One agreed analytics event" },
      { value: 2, label: "A signup or demo path", summary: "Signup or demo path" },
      { value: 4, label: "A CRM or email tool", summary: "CRM or email tool" },
      { value: 8, label: "Something else", summary: "Other integration (to be described)" },
    ],
  } as EstimatorChecklistGroup,
  summary: {
    title: "Your scope summary",
    heading: "Scope summary (estimator)",
    noIntegrations: "No integrations",
    footer:
      "Dependencies to confirm: design and copy readiness, one reviewer, launch date, who owns launch. Extra pages, CMS and custom motion are quoted separately. No price is implied.",
  },
  actions: {
    use: "Use this in my brief",
    copy: "Copy summary",
    copied: "Summary copied",
    copyFailed: "Could not copy. Select the text and copy it by hand.",
    reset: "Reset",
    note: "Your choices stay in this browser tab and are cleared when you close it. Only a short code goes in the link, never text you type.",
  },
} as const;
