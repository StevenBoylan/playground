import Link from "next/link";
import { projects, type PlaygroundProject } from "@/lib/shared/projects";

/** The only link on a card: the call to action. The card itself is not clickable. */
function Cta({ project }: { project: PlaygroundProject }) {
  const className = "focus-ring inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white shadow-sm";
  const style = { background: "linear-gradient(135deg, var(--accent), var(--accent-end))" };
  const label = (
    <>
      {project.cta}
      <span aria-hidden="true">→</span>
    </>
  );
  return project.href && !project.intro ? (
    // A static build under /public: a plain link, not client-side navigation.
    <a href={project.href} className={className} style={style}>
      {label}
    </a>
  ) : (
    <Link href={project.intro ?? `/${project.slug}`} className={className} style={style}>
      {label}
    </Link>
  );
}

export default function PlaygroundHome() {
  return (
    <main className="relative">
      <div className="grid-fade pointer-events-none absolute inset-x-0 top-0 h-[420px]" aria-hidden="true" />
      <div className="relative mx-auto w-full max-w-6xl px-4 pb-20 pt-16 sm:px-6 sm:pt-24">
        <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-3 py-1 text-xs font-medium text-muted backdrop-blur">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
          Open-source concept demos and product ideas
        </p>
        <h1 className="mt-5 max-w-3xl text-5xl font-semibold tracking-tight sm:text-6xl">
          <span className="text-gradient">Ideas you can use,</span>
          <br />
          not just read about.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
          Questions from my work in AI strategy and productisation, turned into things you can try: where to invest, how software might change and how customers might be reached.
        </p>

        <ul className="mt-14 space-y-8">
          {projects.map((p) => (
            <li key={p.slug}>
              <article className="card overflow-hidden">
                {/* Compact header: the concept, then its question. Height follows the text. */}
                <header
                  className="relative overflow-hidden px-5 py-4 sm:px-6 sm:py-5"
                  style={{ background: "linear-gradient(110deg, #005f69 0%, #007a88 55%, #006f99 100%)" }}
                >
                  <div className="grid-fade pointer-events-none absolute inset-0 opacity-60" style={{ filter: "invert(1)" }} aria-hidden="true" />
                  <h2 className="relative text-xl font-bold leading-tight tracking-tight text-white sm:text-2xl">{p.name}</h2>
                  <p className="relative mt-2 text-sm font-medium text-white sm:text-base">{p.question}</p>
                </header>

                <div className="flex flex-col items-start gap-4 p-5 sm:p-6 md:flex-row md:items-center md:justify-between md:gap-10">
                  <p className="max-w-[36rem] leading-relaxed text-muted">{p.summary}</p>
                  {/* The only link on the card. */}
                  <div className="shrink-0">
                    <Cta project={p} />
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
