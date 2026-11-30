import type { LegalSection } from "@/types/legal";

interface LegalTocProps {
  sections: LegalSection[];
}

export function LegalToc({ sections }: LegalTocProps) {
  return (
    <nav aria-label="Table of contents" className="hidden lg:block">
      <div className="sticky top-28 space-y-3">
        <p className="text-sm font-semibold">On this page</p>
        <ol className="space-y-2 border-l pl-4 text-sm text-muted-foreground">
          {sections.map((section) => (
            <li key={section.id}>
              <a href={`#${section.id}`} className="hover:text-foreground">
                {section.title}
              </a>
            </li>
          ))}
        </ol>
      </div>
    </nav>
  );
}
