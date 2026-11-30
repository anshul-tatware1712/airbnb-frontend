import { DESTINATIONS } from "./destinations";
import { ROUTES } from "./routes";

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterColumn {
  title: string;
  links: FooterLink[];
}

const EXPLORED_DESTINATIONS = DESTINATIONS.slice(0, 6);

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: "Explore",
    links: EXPLORED_DESTINATIONS.map((country) => ({
      label: country,
      href: `${ROUTES.search}?country=${encodeURIComponent(country)}`,
    })),
  },
  {
    title: "Hosting",
    links: [
      { label: "Become a host", href: ROUTES.becomeHost },
      { label: "Your listings", href: ROUTES.hostListings },
    ],
  },
  {
    title: "Account",
    links: [
      { label: "Log in or sign up", href: ROUTES.login },
      { label: "Your trips", href: ROUTES.trips },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Terms and conditions", href: ROUTES.terms },
      { label: "Privacy policy", href: ROUTES.privacy },
    ],
  },
];
