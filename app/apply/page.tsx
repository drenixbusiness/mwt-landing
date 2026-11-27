import type { Metadata } from "next";
import { ApplyForm } from "@/components/ApplyForm";
import { Footer } from "@/components/Footer";
import { MobileBar } from "@/components/MobileBar";
import { Nav } from "@/components/Nav";
import { PositionProvider } from "@/components/PositionContext";
import { Reveal } from "@/components/Reveal";
import { POSITION_LABELS, SITE, type Position } from "@/lib/site";

export const metadata: Metadata = {
  title: `Apply — ${SITE.name}`,
  description: `Apply to drive with ${SITE.name}: company driver and owner-operator positions. A recruiter calls you back.`,
  alternates: { canonical: "/apply" },
  openGraph: {
    title: `Apply — ${SITE.name}`,
    description: "Send your driver application in under a minute. A recruiter calls you back.",
    url: "/apply",
  },
};

/** Standalone application page: just the form. `/apply?position=company` preselects the position. */
export default async function ApplyPage({ searchParams }: { searchParams: Promise<{ position?: string }> }) {
  const { position } = await searchParams;
  const initial: Position = position && Object.hasOwn(POSITION_LABELS, position) ? (position as Position) : "owner";

  return (
    <PositionProvider initial={initial}>
      <Nav applyHref="#apply" />
      <main id="main" className="[&>section]:mt-0">
        <ApplyForm kicker="Driver application" />
      </main>
      <Footer />
      <MobileBar applyHref="#apply" />
      <Reveal />
    </PositionProvider>
  );
}
