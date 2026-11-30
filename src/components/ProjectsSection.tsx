import { projects as fallbackProjects } from "@/content/projects";
import { getProjects } from "@/lib/queries";
import { urlFor } from "@/lib/sanity.client";
import { HoverVideo } from "@/components/HoverVideo";

type OffDeskProject = {
  key: string;
  title: string;
  href: string;
  live: boolean;
  statusNote: string;
  description: string;
  imageSrc?: string;
  imageFit?: "cover" | "contain";
  videoSrc?: string;
};

// "Off the desk": the side projects, one row each with a screenshot. Lives on
// the About page (the homepage is kept for the notes) and carries the
// #projects anchor the nav and the /projects redirect point at.
export async function ProjectsSection() {
  const cms = await getProjects();
  const items: OffDeskProject[] =
    cms.length > 0
      ? cms.map((p) => ({
          key: p._id,
          title: p.title,
          href: p.href,
          live: p.live,
          statusNote: p.statusNote,
          description: p.description,
          imageSrc: p.image ? urlFor(p.image).width(1040).height(780).url() : undefined,
          // Demo clips live in /public, keyed by the Sanity slot id.
          videoSrc: fallbackProjects.find((f) => f.slotId === p.slotId)?.video,
        }))
      : fallbackProjects.map((p) => ({
          key: p.slotId,
          title: p.title,
          href: p.href,
          live: p.live,
          statusNote: p.statusNote,
          description: p.description,
          imageSrc: p.image || undefined,
          imageFit: p.imageFit,
          videoSrc: p.video,
        }));

  if (items.length === 0) return null;

  return (
    <section className="offdesk" id="projects" aria-labelledby="offdesk-title">
      <div className="offdesk-head">
        <h2 id="offdesk-title" className="offdesk-title">Off the desk</h2>
        <span className="offdesk-sub">Things I&rsquo;m building</span>
      </div>
      {items.map((p) => (
        <article key={p.key} className="offdesk-row">
          <div className={`offdesk-shot${p.imageFit === "contain" ? " is-contain" : ""}`}>
            {p.imageSrc ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={p.imageSrc} alt="" loading="lazy" decoding="async" />
            ) : null}
            {p.videoSrc ? <HoverVideo src={p.videoSrc} /> : null}
          </div>
          <div>
            <div className="offdesk-meta">
              <h3 className="offdesk-name">
                {/* Only link once a project is live: a dead address reads worse
                    than none. */}
                {p.live && p.href ? (
                  <a href={p.href} target="_blank" rel="noopener noreferrer">
                    {p.title}
                  </a>
                ) : (
                  p.title
                )}
              </h3>
              <span className="offdesk-status">{p.statusNote}</span>
            </div>
            <p className="offdesk-desc">{p.description}</p>
          </div>
        </article>
      ))}
    </section>
  );
}
