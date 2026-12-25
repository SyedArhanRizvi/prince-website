import Link from "next/link";
import { SERVICE_SEO, SERVICE_AREAS } from "@/lib/seo";

/* Related services for internal linking, keyed by slug.
   Repair pages link to their custom-build counterpart and the
   closest related services, with keyword anchor text. */
const RELATED = {
  "sofa-repair": ["new-sofa", "sofa-cum-bed-repair", "recliner-repair"],
  "new-sofa": ["sofa-repair", "new-recliner", "new-highback-chair"],
  "bed-repair": ["new-bed", "sofa-repair", "dining-chair-repair"],
  "new-bed": ["bed-repair", "new-sofa", "new-highback-chair"],
  "recliner-repair": ["new-recliner", "sofa-repair", "highback-chair-repair"],
  "new-recliner": ["recliner-repair", "new-sofa", "new-highback-chair"],
  "highback-chair-repair": ["new-highback-chair", "dining-chair-repair", "recliner-repair"],
  "new-highback-chair": ["highback-chair-repair", "new-sofa", "new-dining-chair"],
  "dining-chair-repair": ["new-dining-chair", "highback-chair-repair", "bed-repair"],
  "new-dining-chair": ["dining-chair-repair", "new-highback-chair", "new-bed"],
  "sofa-cum-bed-repair": ["sofa-repair", "new-sofa", "bed-repair"],
};

export default function RelatedServices({ slug }) {
  const related = (RELATED[slug] ?? []).filter((s) => SERVICE_SEO[s]);
  if (related.length === 0) return null;
  const areas = SERVICE_AREAS.filter((a) => a !== "Delhi NCR").join(", ");

  return (
    <section
      aria-labelledby="related-services-heading"
      className="relative w-full bg-[var(--color-surface)]/60 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <span className="inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[0.3em] text-[var(--color-bronze)]">
          <span className="h-px w-8 bg-[var(--color-bronze)]" />
          Related Services
        </span>
        <h2
          id="related-services-heading"
          className="mt-4 tracking-tight"
        >
          More furniture services in{" "}
          <span className="italic text-[var(--color-bronze)]">Delhi NCR</span>
        </h2>
        <p className="cf-supporting-para mt-4 max-w-2xl text-[var(--color-paragraph)]">
          Comfortify serves {areas} — including Gurgaon — with doorstep
          inspection, repair and custom furniture from our Sikandarpur,
          Gurugram workshop.
        </p>

        <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-5">
          {related.map((relatedSlug) => (
            <li key={relatedSlug}>
              <Link
                href={`/${relatedSlug}`}
                className="group flex h-full flex-col rounded-3xl border border-[var(--color-border)] bg-[var(--color-background)] p-6 transition-colors duration-300 hover:border-[var(--color-bronze)]"
              >
                <span className="font-[family-name:var(--font-heading)] text-2xl font-medium tracking-tight text-[var(--color-heading)] group-hover:text-[var(--color-bronze)]">
                  {SERVICE_SEO[relatedSlug].name} in Delhi NCR
                </span>
                <span className="mt-2 text-sm leading-relaxed text-[var(--color-paragraph)]">
                  {SERVICE_SEO[relatedSlug].description}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
