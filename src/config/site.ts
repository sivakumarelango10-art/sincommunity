/**
 * Central site configuration. Edit links, brand text and storage keys here.
 */
export const JOIN_URL = "https://web.sincommunity.in";
export const LOGIN_URL = "https://web.sincommunity.in/login";

/** The production address. Canonical links, the sitemap and structured data are built from it. */
export const SITE_URL = "https://www.sincommunity.in"; // Vercel redirects sincommunity.in here

export const SITE = {
  name: "SINC",
  fullName: "Society for Innovation, Network & Collaboration",
  tagline: "Where Ambition Finds Its People.",
  message: "Connect. Collaborate. Innovate.",
  /** other names people search for; used in structured data so Google connects them to this site */
  // in order of preference (Google's site-name guidance reads alternateName this way)
  alternateNames: ["Society for Innovation, Network & Collaboration", "SINC Community", "sincommunity", "sincommunity.in"],
  domain: "sincommunity.in",
  /** public contact address for SINC (supplied by SINC) */
  email: "contact@sincommunity.in",
  /** SINC is incubated at the founder's university campus (supplied by SINC) */
  incubator: "Yenepoya (Deemed-to-be University), Bengaluru Campus",
  address: {
    street: "Tower 3B, BCIT, Bhartiya City, Thanisandra Main Road, Kannuru",
    locality: "Bengaluru",
    region: "Karnataka",
    postalCode: "560064",
    country: "IN",
    countryName: "India",
  },
  mapUrl: "https://www.google.com/maps/search/?api=1&query=Yenepoya+(Deemed-to-be+University)+Bengaluru+Campus%2C+Tower+3B%2C+BCIT%2C+Bhartiya+City%2C+Thanisandra+Main+Road%2C+Kannuru%2C+Bengaluru+560064",
  /** one-line definition used in copy and structured data */
  definition: "SINC is a technology-focused community and collaboration ecosystem where ambitious people connect, collaborate, learn, build and grow together.",
  belief: "No one should have to pursue their ambitions alone.",
  /** Every "Join SINC" action opens JOIN_URL; every "Log in" action opens LOGIN_URL. */
  links: {
    join: JOIN_URL,
    login: LOGIN_URL,
    /** the private workspace of the SINC team, a product of SINC */
    teamSinc: "https://team.sincommunity.in/",
  },
  /** Verified social accounts only (supplied by SINC). Add more here when they exist. */
  social: {
    instagram: { url: "https://www.instagram.com/sincommunity.in/", handle: "@sincommunity.in" },
    linkedin: { url: "https://www.linkedin.com/company/sincommunity", handle: "SINC on LinkedIn" },
  },
} as const;

/** Browser storage keys. Changing introSeen makes every visitor see the opening story once more. */
export const STORAGE_KEYS = {
  introSeen: "sinc-intro-seen-v2",
  motion: "sinc-motion",
} as const;

/** Public pages, each prerendered to its own HTML file and listed in the sitemap. */
export const PAGES = [
  { id: "about", path: "/about", label: "About SINC" },
  { id: "leadership", path: "/leadership", label: "Leadership" },
  { id: "team", path: "/team", label: "Meet the team" },
  { id: "products", path: "/product", label: "Products" },
  { id: "contact", path: "/contact", label: "Contact" },
] as const;
export const LEGAL_PAGES = [
  { id: "privacy", path: "/privacy", label: "Privacy Policy" },
  { id: "terms", path: "/terms", label: "Terms of Use" },
] as const;

/** In-page section anchors on the home page, in reading order. */
export const NAV_ITEMS = [
  { id: "story", label: "Our Story" },
  { id: "for-you", label: "For You" },
  { id: "ecosystem", label: "Ecosystem" },
  { id: "team", label: "Our Team" },
] as const;

/** Pages in the main navigation, after the home page sections. */
export const NAV_PAGES = [
  { id: "products", path: "/product", label: "Products" },
  { id: "about", path: "/about", label: "About" },
] as const;

export type NavId = (typeof NAV_ITEMS)[number]["id"] | (typeof NAV_PAGES)[number]["id"];
