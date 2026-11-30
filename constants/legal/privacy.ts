import type { LegalDocumentData } from "@/types/legal";

export const PRIVACY: LegalDocumentData = {
  title: "Privacy policy",
  description: "What BrokeBnB collects, why we collect it, and the choices you have.",
  lastUpdated: "1 December 2026",
  sections: [
    {
      id: "collect",
      title: "1. What we collect",
      paragraphs: [
        "Account details: your name, email address and a hashed password, or the basic profile details Google shares when you sign in with Google.",
        "Booking details: the listing, dates, number of guests and price of each booking, together with the email address we use to send you booking updates.",
        "Host details: if you become a host, the listings you publish and the host profile information you provide.",
      ],
    },
    {
      id: "use",
      title: "2. How we use it",
      paragraphs: [
        "We use your information to run your account, make and confirm bookings, send booking emails, keep the service secure and prevent fraud, and improve how BrokeBnB works.",
      ],
    },
    {
      id: "cookies",
      title: "3. Cookies",
      paragraphs: [
        "We use cookies to keep you signed in. They are strictly necessary, are not readable by scripts on the page, and are removed when you log out or your session expires.",
        "We also store your theme choice in your browser so the site looks the way you left it.",
      ],
    },
    {
      id: "sharing",
      title: "4. Who sees your information",
      paragraphs: [
        "Hosts see the details needed to host your stay. Your name and review text may be shown on listings. We do not sell your personal information.",
        "Our service providers, such as email delivery, process data only to provide their service to us.",
      ],
    },
    {
      id: "retention",
      title: "5. How long we keep it",
      paragraphs: [
        "We keep account and booking records for as long as your account is active and for the period the law requires afterwards. You can ask us to delete your account.",
      ],
    },
    {
      id: "rights",
      title: "6. Your choices",
      paragraphs: [
        "You can update your details, ask for a copy of your data, or ask us to delete it. Depending on where you live, you may have additional rights under local data protection law.",
      ],
    },
    {
      id: "security",
      title: "7. Security",
      paragraphs: [
        "Passwords are stored hashed, sessions use short-lived tokens, and requests between our services are authenticated. No system is perfectly secure, so please use a strong, unique password.",
      ],
    },
    {
      id: "changes",
      title: "8. Changes to this policy",
      paragraphs: [
        "If we change this policy we will update the date above and, for significant changes, tell you in the app.",
      ],
    },
  ],
};
