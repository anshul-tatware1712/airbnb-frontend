import { BadgeCheckIcon, CalendarCheckIcon, ShieldCheckIcon } from "@animateicons/react/lucide";
import type { ReactNode } from "react";

interface Highlight {
  icon: ReactNode;
  title: string;
  text: string;
}

const ICON_SIZE = 28;

const HIGHLIGHTS: Highlight[] = [
  {
    icon: <CalendarCheckIcon size={ICON_SIZE} />,
    title: "Flexible cancellation",
    text: "Many stays let you cancel for free. The policy is shown before you book.",
  },
  {
    icon: <BadgeCheckIcon size={ICON_SIZE} />,
    title: "Verified hosts",
    text: "Hosts are real people with a public profile, ratings and response times.",
  },
  {
    icon: <ShieldCheckIcon size={ICON_SIZE} />,
    title: "Secure booking",
    text: "Your booking is confirmed in two steps, and the price is calculated by us.",
  },
];

export function HomeHighlights() {
  return (
    <section
      aria-label="Why book with us"
      className="mx-auto grid w-full max-w-7xl gap-6 px-4 py-12 sm:grid-cols-3 sm:px-6"
    >
      {HIGHLIGHTS.map((item) => (
        <div key={item.title} className="space-y-2 rounded-2xl border p-6">
          <span className="text-primary">{item.icon}</span>
          <h3 className="font-semibold">{item.title}</h3>
          <p className="text-sm text-muted-foreground">{item.text}</p>
        </div>
      ))}
    </section>
  );
}
