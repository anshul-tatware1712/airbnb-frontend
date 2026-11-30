import { MARKETS } from "./markets";
import { ROUTES } from "./routes";

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterColumn {
  title: string;
  links: FooterLink[];
}

const EXPLORED_MARKETS = MARKETS.slice(0, 6);

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: "Explore",
    links: EXPLORED_MARKETS.map(({ city }) => ({
      label: city,
      href: `${ROUTES.search}?city=${encodeURIComponent(city)}`,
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
