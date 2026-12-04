import { work } from "#content";
import { CaseCard } from "@/components/case-card";
import { Hero } from "@/components/home/hero";
import { MoreProjects } from "@/components/home/more-projects";
import { LihaShowcase } from "@/components/home/liha-showcase";
import { ProofStrip } from "@/components/home/proof-strip";
import { SectionHeading } from "@/components/section-heading";
import { Timeline } from "@/components/timeline";

export default function Home() {
  const studies = work.filter((w) => w.slug !== "liha-platform").sort((a, b) => a.order - b.order);
  const featured = studies.filter((w) => w.featured);
  const rest = studies.filter((w) => !w.featured);
  return (
    <div className="container-page">
      <Hero />
      <div className="grid gap-20 md:gap-32">
        <ProofStrip />

        <LihaShowcase />

        <section aria-labelledby="work-title">
          <SectionHeading id="work-title" eyebrow="Selected work" title="Projects and case studies" href="/work" linkLabel="All case studies" />
          <ul className="grid gap-4 md:grid-cols-3">
            {featured.map((w, i) => (
              <li key={w.slug} data-reveal style={{ "--i": i } as React.CSSProperties}>
                <CaseCard item={w} large />
              </li>
            ))}
          </ul>
          <ul className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((w, i) => (
              <li key={w.slug} data-reveal style={{ "--i": i } as React.CSSProperties}>
                <CaseCard item={w} />
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="more-title">
          <SectionHeading id="more-title" eyebrow="Also built" title="More projects" href="/resume" linkLabel="Full resume" />
          <MoreProjects />
        </section>

        <section aria-labelledby="timeline-title" className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-4">
            <SectionHeading id="timeline-title" eyebrow="Path" title="Career" />
            <a href="/about" className="link -mt-4 inline-block text-small text-muted hover:text-ink">More about me</a>
          </div>
          <div className="md:col-span-8">
            <Timeline />
          </div>
        </section>
      </div>
    </div>
  );
}
