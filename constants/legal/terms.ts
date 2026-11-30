import type { LegalDocumentData } from "@/types/legal";

export const TERMS: LegalDocumentData = {
  title: "Terms and conditions",
  description:
    "The rules for using BrokeBnB as a guest or as a host. Please read them before booking or listing a place.",
  lastUpdated: "1 December 2026",
  sections: [
    {
      id: "acceptance",
      title: "1. Accepting these terms",
      paragraphs: [
        "By creating an account, searching for stays or making a booking on BrokeBnB you agree to these terms. If you do not agree, please do not use the service.",
        "We may update these terms from time to time. The date at the top of this page shows when they last changed, and continuing to use BrokeBnB after a change means you accept the new version.",
      ],
    },
    {
      id: "accounts",
      title: "2. Your account",
      paragraphs: [
        "You must provide accurate details when you sign up and keep your login credentials private. You are responsible for everything that happens under your account.",
        "Every new account starts as a guest account. You can become a host at any time, which adds the ability to list and manage places.",
      ],
    },
    {
      id: "bookings",
      title: "3. Booking a stay",
      paragraphs: [
        "A booking starts as pending while we reserve the nights for you, and becomes confirmed only after you complete the confirmation step. A pending booking that is not confirmed may be released.",
        "The total price is calculated by BrokeBnB from the nightly rate of each night you book, plus any cleaning or extra guest fees shown at checkout. Prices are shown in the currency of the listing's country.",
        "Each listing sets a minimum and maximum number of nights and a maximum number of guests. Bookings that break those limits cannot be made.",
      ],
    },
    {
      id: "cancellations",
      title: "4. Cancellations",
      paragraphs: [
        "Each listing has a cancellation policy, such as flexible, moderate or strict. The policy is shown on the listing page before you book, and it decides what, if anything, is refunded if you cancel.",
        "If a host cancels a confirmed booking, you are entitled to a full refund of what you paid for the affected nights.",
      ],
    },
    {
      id: "hosts",
      title: "5. Hosting",
      paragraphs: [
        "Hosts must describe their place honestly, keep their calendar and prices up to date, and have the right to rent out the property. Photos and descriptions must show the place as guests will find it.",
        "Hosts can edit only the listings they created. We may remove a listing that is misleading, unsafe or breaks the law.",
      ],
    },
    {
      id: "conduct",
      title: "6. Acceptable use",
      paragraphs: [
        "Do not use BrokeBnB to break the law, harass other people, post false reviews, scrape the service, or interfere with how it works. We may suspend accounts that do.",
      ],
    },
    {
      id: "reviews",
      title: "7. Reviews and content",
      paragraphs: [
        "Reviews should reflect a real stay. You keep ownership of the content you post, and you give BrokeBnB permission to display it on the service.",
      ],
    },
    {
      id: "liability",
      title: "8. Liability",
      paragraphs: [
        "BrokeBnB connects guests and hosts and is not a party to the stay itself. To the extent the law allows, we are not liable for the condition of a listing or for losses that come from a stay.",
        "Nothing in these terms limits rights you have under the consumer protection laws that apply to you.",
      ],
    },
    {
      id: "contact",
      title: "9. Questions",
      paragraphs: ["If anything here is unclear, contact us through the support options listed in your account."],
    },
  ],
};
