import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import type { Credit as CreditType, Project } from "@/lib/projects";
import {
  projects,
  getProject,
  REGISTER_LABEL,
  REGISTER_COLOR,
  LINK_KIND_LABEL,
  getProjectGallery,
  getProjectLogos,
  creditName,
} from "@/lib/projects";

// Slugs whose image belongs on the landing tile only, so the project page runs
// as text. The landing has its own NO_GALLERY set in app/page.tsx.
const NO_DETAIL_GALLERY = new Set(["exclosure"]);

type PageProps = {
  params: { slug: string };
};

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const p = getProject(params.slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.body,
  };
}

export default function ProjectPage({ params }: PageProps) {
  const p = getProject(params.slug);
  if (!p) notFound();

  const gallery = NO_DETAIL_GALLERY.has(p.slug) ? [] : getProjectGallery(p.slug);
  const logos = getProjectLogos(p.slug);
  const visibleLinks = (p.links ?? []).filter((l) => l.kind !== "gallery");

  return (
    <div className="page">
      <nav className="nav" aria-label="Primary">
        <Link href="/" className="nav__brand">
          Clara G
        </Link>
        <div className="nav__links">
          <Link href="/#work">Work</Link>
          <Link href="/#comms">Comms</Link>
          <Link href="/#contact">Contact</Link>
        </div>
      </nav>

      <article className="project-detail section">
        <Link href="/#work" className="project-detail__back">
          ← Back to work
        </Link>

        <span
          className="eyebrow project-detail__eyebrow"
          style={{ color: REGISTER_COLOR[p.register] }}
        >
          {REGISTER_LABEL[p.register]}
        </span>

        <h1 className="project-detail__title">{p.title}</h1>

        {!p.meta && (
          <p className="project-detail__meta">
            {p.place}
            {p.year !== undefined ? ` \u00b7 ${p.year}` : ""}
          </p>
        )}

        <div className="project-detail__cols">
          <aside className="project-detail__aside">
        {p.meta && p.meta.length > 0 && (
          <dl className="project-detail__credits">
            {p.meta.map((row) => (
              <div key={row.label} className="project-detail__credit">
                <dt className="project-detail__credit-label">{row.label}</dt>
                <dd className="project-detail__credit-value">
                  {row.items.map((item) => (
                    <span key={item.text} className="project-detail__credit-item">
                      {item.href ? (
                        <a href={item.href} target="_blank" rel="noreferrer">
                          {item.text}
                        </a>
                      ) : (
                        item.text
                      )}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        )}
          </aside>

          <div className="project-detail__main">

        {gallery.length > 0 && (
          <div
            className="project-detail__gallery"
            role="region"
            aria-label={`${p.title} gallery`}
          >
            {gallery.map((src, i) => (
              <figure key={src} className="project-detail__gallery-item">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={src}
                  alt={`${p.title}, ${i + 1} of ${gallery.length}`}
                  loading={i < 2 ? "eager" : "lazy"}
                />
              </figure>
            ))}
          </div>
        )}

        {p.video && gallery.length === 0 && (
          <div className="project-detail__video">
            <div className="project-detail__video-frame">
              <iframe
                src={p.video.embed}
                title={`${p.title}: ${p.video.label}`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
          </div>
        )}

        <div className="project-detail__body">
          {renderDetail(p.detail ?? p.body)}
        </div>

        {p.cta && (
          <a
            href={p.cta.href}
            className="project-detail__cta"
            target="_blank"
            rel="noreferrer"
          >
            <span className="project-detail__cta-label">{p.cta.label}</span>
            <span className="project-detail__cta-arrow">→</span>
          </a>
        )}

        {p.commissionedBy && (
          <div className="project-detail__partners">
            <span className="eyebrow project-detail__partners-label">
              Commissioned by
            </span>
            <ul className="project-detail__partners-list">
              <li>
                <Credit credit={p.commissionedBy} />
              </li>
            </ul>
          </div>
        )}

        {p.partners && p.partners.length > 0 && (
          <div className="project-detail__partners">
            <span className="eyebrow project-detail__partners-label">
              Partners
            </span>
            <ul className="project-detail__partners-list">
              {p.partners.map((partner) => (
                <li key={creditName(partner)}>
                  <Credit credit={partner} />
                </li>
              ))}
            </ul>
          </div>
        )}

        {logos.length > 0 && (
          <div className="project-detail__logos">
            <ul className="project-detail__logos-row">
              {logos.map((logo) => (
                <li key={logo.src} className="project-detail__logo">
                  {creditHref(p, logo.name) ? (
                    <a
                      href={creditHref(p, logo.name)}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={logo.src} alt={logo.name} loading="lazy" />
                    </a>
                  ) : (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img src={logo.src} alt={logo.name} loading="lazy" />
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}

        {visibleLinks.length > 0 && (
          <div className="project-detail__links">
            <span className="eyebrow project-detail__partners-label">
              Links
            </span>
            <ul className="project-detail__links-list">
              {visibleLinks.map((link) => (
                <li key={link.href} className="project-detail__link-item">
                  <span className="project-detail__link-kind">
                    {LINK_KIND_LABEL[link.kind]}
                  </span>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="project-detail__link-label"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
          </div>
        </div>
      </article>
    </div>
  );
}

// Matches a logo file (04-reality-gives.png) to the credited organisation of
// the same name, so the mark links where the name links.
function creditHref(p: Project, logoName: string) {
  const key = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "");
  const credits: CreditType[] = [
    ...(p.commissionedBy ? [p.commissionedBy] : []),
    ...(p.partners ?? []),
  ];
  const hit = credits.find(
    (c) => typeof c !== "string" && key(c.name).startsWith(key(logoName)),
  );
  return hit && typeof hit !== "string" ? hit.href : undefined;
}

function Credit({ credit }: { credit: CreditType }) {
  if (typeof credit === "string") return <>{credit}</>;
  return (
    <a
      href={credit.href}
      target="_blank"
      rel="noreferrer"
      className="project-detail__credit-link"
    >
      {credit.name}
    </a>
  );
}

// Inline emphasis: *term* becomes <em>, used for Catalan and other
// non-English terms in the body copy.
function inline(text: string) {
  return text.split(/(\*[^*]+\*)/g).map((chunk, i) =>
    chunk.startsWith("*") && chunk.endsWith("*") && chunk.length > 2 ? (
      <em key={i}>{chunk.slice(1, -1)}</em>
    ) : (
      chunk
    )
  );
}

type Block =
  | { kind: "heading"; text: string }
  | { kind: "step"; num: string; text: string }
  | { kind: "subheading"; text: string }
  | { kind: "stats"; items: { value: string; label: string }[] }
  | { kind: "flows" }
  | { kind: "asks"; items: { title: string; body: string }[] }
  | { kind: "lede"; text: string }
  | { kind: "para"; text: string };

function renderDetail(source: string) {
  const paras = source
    .split(/\n\s*\n/)
    .map((x) => x.trim())
    .filter(Boolean);

  const blocks: Block[] = [];
  let seenHeading = false;

  for (const para of paras) {
    if (para.startsWith("## ")) {
      seenHeading = true;
      blocks.push({ kind: "heading", text: para.slice(3) });
    } else if (para.startsWith("### ")) {
      const text = para.slice(4);
      const step = text.match(/^(\d{2})\s+(.*)$/);
      if (step) blocks.push({ kind: "step", num: step[1], text: step[2] });
      else blocks.push({ kind: "subheading", text });
    } else if (para.startsWith(">> ")) {
      const [title, ...rest] = para.slice(3).split("|");
      const item = { title: title.trim(), body: rest.join("|").trim() };
      const prev = blocks[blocks.length - 1];
      if (prev && prev.kind === "asks") prev.items.push(item);
      else blocks.push({ kind: "asks", items: [item] });
    } else if (para === "@@flows") {
      blocks.push({ kind: "flows" });
    } else if (para.startsWith(":: ")) {
      const [value, ...rest] = para.slice(3).split("|");
      const item = { value: value.trim(), label: rest.join("|").trim() };
      const last = blocks[blocks.length - 1];
      if (last && last.kind === "stats") last.items.push(item);
      else blocks.push({ kind: "stats", items: [item] });
    } else if (!seenHeading) {
      blocks.push({ kind: "lede", text: para });
    } else {
      blocks.push({ kind: "para", text: para });
    }
  }

  return blocks.map((b, i) => {
    const key = `${b.kind}-${i}`;
    switch (b.kind) {
      case "heading":
        return (
          <h2 key={key} className="project-detail__heading">
            {b.text}
          </h2>
        );
      case "step":
        return (
          <h3 key={key} className="project-detail__step">
            <span className="project-detail__step-num">{b.num}</span>
            <span className="project-detail__step-label">{b.text}</span>
          </h3>
        );
      case "subheading":
        return (
          <h3 key={key} className="project-detail__subheading">
            {b.text}
          </h3>
        );
      case "stats":
        return (
          <dl key={key} className="project-detail__stats">
            {b.items.map((it) => (
              <div key={it.label} className="project-detail__stat">
                <dt className="project-detail__stat-value">{it.value}</dt>
                <dd className="project-detail__stat-label">{it.label}</dd>
              </div>
            ))}
          </dl>
        );
      case "asks":
        return (
          <div key={key} className="asks">
            {b.items.map((it) => (
              <div key={it.title} className="ask">
                <span className="ask__title">{it.title}</span>
                <p className="ask__body">{inline(it.body)}</p>
              </div>
            ))}
          </div>
        );
      case "flows":
        return <Flows key={key} />;
      case "lede":
        return (
          <p key={key} className="project-detail__lede">
            {inline(b.text)}
          </p>
        );
      default:
        return <p key={key}>{inline(b.text)}</p>;
    }
  });
}

type Loop = {
  title: string;
  steps: string[][];
  close: string[];
  closeLabel: string;
};

const LOOPS = [
  {
    title: "The capital loop",
    x: 60,
    arc: "M 60,379 C 14,379 14,87 60,87",
    steps: [
      ["An operator", "subscribes"],
      ["The pool lends", "to a cooperative"],
      ["A building comes", "off the market"],
      ["Residents pay", "a use fee"],
    ],
    close: ["Principal and coupon", "return, four years"],
  },
  {
    title: "The reputation loop",
    x: 330,
    arc: "M 530,379 C 576,379 576,87 530,87",
    steps: [
      ["An operator", "subscribes"],
      ["A steward verifies", "the homes"],
      ["The certificate", "reaches a level"],
      ["Travellers choose", "the rated stays"],
    ],
    close: ["Social licence, and", "permits run smoother"],
  },
];

const BOX_W = 200;
const BOX_H = 54;
const ROWS = [60, 132, 204, 276];
const CLOSE_Y = 352;

function Flows() {
  return (
    <figure className="flows">
      <div className="flows__scroll">
        <svg
          viewBox="0 0 590 430"
          className="flows__svg"
          role="img"
          aria-label="Two returns run in parallel from one subscription, a capital loop and a reputation loop, each closing back on the operator."
        >
          <defs>
            <marker
              id="flow-arrow"
              markerWidth="9"
              markerHeight="8"
              refX="7"
              refY="3"
              orient="auto"
              markerUnits="userSpaceOnUse"
            >
              <path d="M0,0 L7,3 L0,6" fill="none" strokeWidth="1.2" />
            </marker>
          </defs>

          {LOOPS.map((loop) => {
            const cx = loop.x + BOX_W / 2;
            return (
              <g key={loop.title}>
                <text x={loop.x} y={28} className="flows__caption">
                  {loop.title}
                </text>

                {loop.steps.map((lines, i) => (
                  <g key={lines.join(" ")}>
                    <rect
                      x={loop.x}
                      y={ROWS[i]}
                      width={BOX_W}
                      height={BOX_H}
                      rx="4"
                      className="flows__box"
                    />
                    <text x={cx} y={ROWS[i] + 22} className="flows__label">
                      {lines[0]}
                    </text>
                    <text x={cx} y={ROWS[i] + 39} className="flows__label">
                      {lines[1]}
                    </text>
                    <line
                      x1={cx}
                      y1={ROWS[i] + BOX_H}
                      x2={cx}
                      y2={(ROWS[i + 1] ?? CLOSE_Y) - 2}
                      className="flows__line"
                      markerEnd="url(#flow-arrow)"
                    />
                  </g>
                ))}

                <rect
                  x={loop.x}
                  y={CLOSE_Y}
                  width={BOX_W}
                  height={BOX_H}
                  rx="4"
                  className="flows__box flows__box--close"
                />
                <text x={cx} y={CLOSE_Y + 22} className="flows__label flows__label--close">
                  {loop.close[0]}
                </text>
                <text x={cx} y={CLOSE_Y + 39} className="flows__label flows__label--close">
                  {loop.close[1]}
                </text>

                <path
                  d={loop.arc}
                  className="flows__arc"
                  markerEnd="url(#flow-arrow)"
                />
              </g>
            );
          })}
        </svg>
      </div>
    </figure>
  );
}
