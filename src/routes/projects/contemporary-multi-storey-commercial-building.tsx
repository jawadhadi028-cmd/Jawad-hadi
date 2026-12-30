import { createFileRoute } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

const projectTitle = "Contemporary Multi-Storey Commercial Building";
const projectCategory = "Architectural BIM Modelling & 3D Visualization";
const projectCaption =
  "Architectural BIM model and 3D visualization of a contemporary multi-storey commercial building, created in Autodesk Revit.";

export const Route = createFileRoute("/projects/contemporary-multi-storey-commercial-building")({
  head: () => ({
    meta: [
      { title: `${projectTitle} — Jawad Hadi` },
      { name: "description", content: projectCaption },
    ],
  }),
  component: ProjectDetail,
});

function ProjectDetail() {
  return (
    <main className="min-h-screen bg-background">
      <header className="bg-navy text-navy-foreground">
        <div className="mx-auto max-w-6xl px-6 py-6">
          <a
            href="/#projects"
            className="inline-flex items-center gap-2 text-sm text-navy-muted transition hover:text-accent"
          >
            <ArrowLeft size={16} />
            Back to selected work
          </a>
        </div>
        <div className="mx-auto max-w-6xl px-6 pb-16 pt-8 md:pb-20">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-accent">
            {projectCategory}
          </p>
          <h1 className="max-w-4xl text-4xl leading-tight md:text-6xl">{projectTitle}</h1>
          <p className="mt-5 max-w-2xl leading-relaxed text-navy-muted">{projectCaption}</p>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-6 py-14 md:py-20">
        <div className="grid gap-8 md:grid-cols-2">
          <figure className="overflow-hidden rounded-xl border bg-card">
            <img
              src="/assets/contemporary-commercial-building-front.jpeg"
              alt="Front view of the contemporary multi-storey commercial building visualization"
              className="aspect-[4/3] w-full object-cover"
            />
            <figcaption className="px-5 py-3 text-sm text-muted-foreground">Front view</figcaption>
          </figure>
          <figure className="overflow-hidden rounded-xl border bg-card">
            <img
              src="/assets/contemporary-commercial-building-aerial.jpeg"
              alt="Elevated view of the contemporary multi-storey commercial building visualization"
              className="aspect-[4/3] w-full object-cover"
            />
            <figcaption className="px-5 py-3 text-sm text-muted-foreground">
              Elevated view
            </figcaption>
          </figure>
        </div>

        <div className="mt-12 grid gap-8 border-t pt-8 sm:grid-cols-[1fr_auto] sm:items-start">
          <div>
            <h2 className="text-2xl">Project overview</h2>
            <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">{projectCaption}</p>
          </div>
          <div className="sm:min-w-48">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
              Software
            </h2>
            <p className="mt-2 font-semibold">Autodesk Revit</p>
          </div>
        </div>
      </section>
    </main>
  );
}
