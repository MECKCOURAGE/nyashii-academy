import type { Metadata } from "next";
import GraduateProfile from "@/screens/graduate/page";
import { getGraduate, getGraduates, normaliseId } from "@/data/graduates";
import { graduateHref, site } from "@/data/site";
import { verify } from "@/data/verify";
import { pageMetadata } from "@/lib/seo";

/* The certificates known today are built ahead of time, so a click or a scanned QR code fetches
   a finished page and there is no loading placeholder to show first. This tells Next.js that
   waiting for the page is intended, which stops its development-only "instant navigation" check
   reporting the route. An ID it has not seen is looked up when it is first asked for. */
export const instant = false;

export function generateStaticParams() {
  return getGraduates().map((graduate) => ({ id: graduate.id }));
}

/** The ID as it will be shown back when it matches nothing: tidied, and never absurdly long. */
function shownId(id: string): string {
  return normaliseId(id).slice(0, 40);
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const graduate = getGraduate(id);

  // "Not verified" answers stay out of search results. So do the sample records.
  if (!graduate) {
    return pageMetadata({ title: verify.missing.title, path: graduateHref(shownId(id)), noIndex: true });
  }
  return pageMetadata({
    title: `${graduate.name}, ${verify.badge}`,
    description: `${graduate.name} completed the ${graduate.classLabel} at ${site.name}, ${graduate.start} to ${graduate.end}. Certificate ID ${graduate.id}.`,
    path: graduateHref(graduate.id),
    noIndex: site.sampleData,
  });
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <GraduateProfile id={shownId(id)} graduate={getGraduate(id)} />;
}
