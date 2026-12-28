import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { programmeMetadata, ProgrammeSchema, RelatedProgrammes } from "../components/ProgrammeSeo";
import { flagshipHref, researchProgrammes } from "../data/researchProgrammes";

// The flagship programme already has a dedicated page. The other three
// programme cards now resolve to their own existing catalogue descriptions.
const overviewProgrammes = researchProgrammes.filter(
  (programme) => programme.href !== flagshipHref,
);

export const dynamicParams = false;

export function generateStaticParams() {
  return overviewProgrammes.map((programme) => ({
    programme: programme.href.split("/").pop()!,
  }));
}

function findProgramme(slug: string) {
  return overviewProgrammes.find((programme) => programme.href === `/research/${slug}`);
}

type Props = { params: Promise<{ programme: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const programme = findProgramme((await params).programme);
  if (!programme) notFound();
  return programmeMetadata(programme);
}

export default async function ResearchProgrammeOverview({ params }: Props) {
  const programme = findProgramme((await params).programme);
  if (!programme) notFound();

  return (
    <main className="bg-white">
      <ProgrammeSchema programme={programme} />
      <section className="bg-slate-950 text-white">
        <div className="mx-auto max-w-7xl px-6 py-20 md:px-8 md:py-28">
          <Link href="/research#research-programmes" className="inline-flex text-sm font-semibold text-amber-400 transition hover:text-amber-300">
            ← Back to Research Programmes
          </Link>
          <p className="mt-10 text-sm font-semibold uppercase tracking-[0.3em] text-amber-400">
            {programme.category} · {programme.status}
          </p>
          <h1 className="mt-6 max-w-5xl text-4xl font-bold tracking-tight md:text-6xl">{programme.title}</h1>
          <p className="mt-8 max-w-4xl text-xl leading-9 text-slate-300">{programme.description}</p>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-6 py-16 md:px-8 md:py-24">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-700">Programme overview</p>
        <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950">Scholarly Contribution</h2>
        <p className="mt-6 max-w-4xl text-lg leading-8 text-slate-700">{programme.contribution}</p>
        <h2 className="mt-12 text-2xl font-bold text-slate-950">Research Themes</h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-3">
          {programme.topics.map((topic) => (
            <li key={topic} className="rounded-2xl border border-slate-200 bg-slate-50 p-6 font-semibold text-slate-900">{topic}</li>
          ))}
        </ul>
        <p className="mt-10 max-w-4xl leading-7 text-slate-600">
          This page summarises the research agenda as described in the Research Hub. It does not represent a list of completed projects or publications.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link href="/publications" className="rounded-xl bg-slate-950 px-6 py-3 font-semibold text-white transition hover:bg-amber-700">View Publications</Link>
          <Link href="/contact" className="rounded-xl border border-slate-300 px-6 py-3 font-semibold text-slate-900 transition hover:border-amber-600">Discuss Research Collaboration</Link>
        </div>
      </section>
      <RelatedProgrammes currentHref={programme.href} />
    </main>
  );
}
