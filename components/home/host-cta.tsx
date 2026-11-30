import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";

export function HostCta() {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 pb-16 sm:px-6">
      <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-primary/10 p-8 sm:flex-row sm:items-center sm:p-12">
        <div className="space-y-2">
          <h2 className="text-2xl font-semibold tracking-tight">Have a place to share?</h2>
          <p className="max-w-md text-muted-foreground">
            Become a host, list your place and welcome guests. It only takes a few steps.
          </p>
        </div>
        <Button asChild size="lg" className="rounded-full">
          <Link href={ROUTES.becomeHost}>Become a host</Link>
        </Button>
      </div>
    </section>
  );
}
