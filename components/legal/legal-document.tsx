import type { LegalDocumentData } from "@/types/legal";
import { LegalToc } from "./legal-toc";

interface LegalDocumentProps {
  document: LegalDocumentData;
}

export function LegalDocument({ document }: LegalDocumentProps) {
  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-12 sm:px-6">
      <header className="mb-10 space-y-3">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{document.title}</h1>
        <p className="text-muted-foreground">{document.description}</p>
        <p className="text-sm text-muted-foreground">Last updated {document.lastUpdated}</p>
      </header>
      <div className="grid gap-12 lg:grid-cols-[220px_1fr]">
        <LegalToc sections={document.sections} />
        <article className="space-y-10">
          {document.sections.map((section) => (
            <section key={section.id} id={section.id} className="scroll-mt-28 space-y-3">
              <h2 className="text-xl font-semibold">{section.title}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="leading-7 text-muted-foreground">
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
        </article>
      </div>
    </div>
  );
}
