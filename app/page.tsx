import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Button } from "@/components/ui/button";
import { SITE_DESCRIPTION, SITE_NAME } from "@/constants/site";

export default function HomePage() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 p-6 text-center">
      <h1 className="text-4xl font-semibold tracking-tight">{SITE_NAME}</h1>
      <p className="max-w-md text-muted-foreground">{SITE_DESCRIPTION}</p>
      <div className="flex items-center gap-2">
        <Button>Explore stays</Button>
        <ThemeToggle />
      </div>
    </main>
  );
}
