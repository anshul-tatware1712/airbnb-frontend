import { SITE_DESCRIPTION, SITE_NAME } from "@/constants/site";

export default function HomePage() {
  return (
    <section className="flex flex-1 flex-col items-center justify-center gap-4 px-4 py-24 text-center">
      <h1 className="text-4xl font-semibold tracking-tight">{SITE_NAME}</h1>
      <p className="max-w-md text-muted-foreground">{SITE_DESCRIPTION}</p>
    </section>
  );
}
