export interface TeamDiscipline {
  key: "strategy" | "design" | "engineering" | "quality";
  title: string;
  body: string;
  /** What this discipline owns on a project. */
  owns: string[];
}

/** Studio team shown by discipline, not by name. Add or edit disciplines here as the team grows. */
export const teamCopy = {
  id: "team",
  eyebrow: "The team",
  title: "A senior team behind every page.",
  intro: "Every project is covered end to end by specialists in strategy, design, engineering and quality, with one point of contact from brief to handover.",
  disciplines: [
    {
      key: "strategy",
      title: "Strategy & delivery",
      body: "Shapes the brief, keeps scope clear and runs the schedule.",
      owns: ["Discovery and scope", "Timeline and communication", "Launch plan"],
    },
    {
      key: "design",
      title: "Design & conversion",
      body: "Turns your offer into a page structure built to convert.",
      owns: ["Page structure", "Responsive layouts", "Calls to action"],
    },
    {
      key: "engineering",
      title: "Front-end engineering",
      body: "Builds fast, clean, editable code from your design.",
      owns: ["Figma to code", "Forms and integrations", "Performance"],
    },
    {
      key: "quality",
      title: "Quality & accessibility",
      body: "Tests every build on real devices before it ships.",
      owns: ["Cross-device testing", "Accessibility checks", "Handover review"],
    },
  ] as TeamDiscipline[],
};

export interface ProcessStep {
  /** Short stage label shown in the timeline. */
  label: string;
  title: string;
  body: string;
  /** Who acts at this stage, as plain text. */
  owner: string;
}

export const processCopy = {
  id: "process",
  eyebrow: "How it works",
  title: "From inputs to handover.",
  intro: "Five stages. First we review your inputs and agree acceptance criteria, then you see a responsive staging build, then one consolidated round of feedback leads to deployment and handover.",
  steps: [
    {
      label: "Inputs",
      title: "Review inputs, agree acceptance criteria",
      body: "We check your approved design or brief, final copy and launch date, then agree in writing what done looks like.",
      owner: "You supply, we review",
    },
    {
      label: "Staging",
      title: "Share a responsive staging build",
      body: "You review a working build on staging, on phone and desktop, with one named reviewer on your side.",
      owner: "Engineering",
    },
    {
      label: "Feedback",
      title: "Collect consolidated feedback",
      body: "Your reviewer sends one consolidated round of changes. Written staging approval moves the project on.",
      owner: "Your reviewer",
    },
    {
      label: "Deploy",
      title: "Test the form, then deploy",
      body: "We test the form and the agreed analytics event, then deploy to a supported host.",
      owner: "Quality & engineering",
    },
    {
      label: "Handover",
      title: "Hand over source and access",
      body: "You receive the source, access and a handover recording so your team can run the site.",
      owner: "Delivery lead",
    },
  ] as ProcessStep[],
  timing: {
    title: "Typical timing",
    items: [
      { label: "Build", value: "About 5 working days after all inputs arrive" },
      { label: "Review", value: "About 2 business days for your feedback" },
    ],
    note: "Typical for a single responsive page with up to six sections. We confirm the real timing after reviewing your design. It is an estimate, not a guarantee.",
  },
};