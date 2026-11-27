export interface PlaygroundProject {
  slug: string;
  /** The concept's name: the card's title. */
  name: string;
  /** The question shown under the name. */
  question: string;
  /** One sentence on what the visitor can explore or decide. */
  summary: string;
  cta: string;
  /** Where the card's button goes when it is not `/<slug>`: an explainer page that sits in front of the demo. */
  intro?: string;
  /** Set for demos that are static builds under /public rather than Next routes. */
  href?: string;
  /** The demo itself asks for a password. */
  gated?: boolean;
}

/** In the order they appear on the landing page. */
export const projects: PlaygroundProject[] = [
  {
    slug: "4gates",
    name: "The Four Gates",
    question: "How do you know your idea is ready for the next step?",
    summary: "Check the evidence behind your own idea and decide whether it has earned the next investment.",
    cta: "Check your evidence",
  },
  {
    slug: "paa",
    name: "Post-Application Architecture",
    question: "Why use multiple applications to complete one task?",
    summary: "See how a request could become a working interface, with AI coordinating the task, services carrying it out and policies setting the limits.",
    cta: "See the architecture",
    intro: "/paa-concept",
    gated: true,
  },
  {
    slug: "lim",
    name: "Latent Intent Marketing",
    question: "What happens when customers stop searching?",
    summary: "Follow a fictional example and decide which data sources an assistant may use before it puts an offer together.",
    cta: "Try the offer simulator",
    intro: "/life",
    href: "/lim",
  },
];
