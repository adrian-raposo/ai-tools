"use client";
import { useState, useRef } from "react";
import { announcements, builtProjects, roles } from "@/content/profile";
function PortfolioRole({ company }: { company: string }) {
  const role = roles.find((r) => r.company === company)!;
  return (
    <div className="doc-role">
      {role.title} · {role.dates}
    </div>
  );
}

type VideoSample = { id: string; title: string };

function PortfolioVideo({
  id,
  title,
  type,
  onPlay,
}: VideoSample & { type: string; onPlay: (video: VideoSample) => void }) {
  return (
    <a
      href={`https://www.youtube.com/watch?v=${id}`}
      target="_blank"
      rel="noopener noreferrer"
      className="video-card"
      aria-haspopup="dialog"
      onClick={(event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
          return;
        event.preventDefault();
        onPlay({ id, title });
      }}
    >
      <div className="video-thumb">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`https://img.youtube.com/vi/${id}/mqdefault.jpg`}
          alt=""
          loading="lazy"
        />
        <div className="video-play" aria-hidden="true">
          ▶
        </div>
      </div>
      <div className="video-meta">
        <span className="video-type">{type}</span>
        <p className="video-title">{title}</p>
      </div>
    </a>
  );
}

export default function PortfolioSections() {
  const [activeVideo, setActiveVideo] = useState<VideoSample | null>(null);
  const videoDialogRef = useRef<HTMLDialogElement>(null);

  const playVideo = (video: VideoSample) => {
    setActiveVideo(video);
    videoDialogRef.current?.showModal();
  };

  const [collection, setCollection] = useState(0);
  const [showMoreVideos, setShowMoreVideos] = useState(false);

  return (
    <>
      {/* AI TOOLS */}
      <section id="tools">
        <div className="panel-content">
          <p className="label">Portfolio</p>
          <h2 className="stitle">AI Tools I&apos;ve Built</h2>
          <p className="tools-intro">
            Real tools solving real documentation problems — built with Next.js,
            Claude, and Groq. Including this site itself.
          </p>
          <div className="tools-grid">
            <a href={builtProjects[0].url} className="tool-card">
              <div className="ticon">📄</div>
              <h3 className="ttitle">Ask My Docs</h3>
              <p className="tdesc">
                Upload Markdown or text files and ask questions in plain
                language. The app finds relevant passages in your browser and
                uses GPT-OSS 20B via Groq to answer with sources.
              </p>
              <div className="tfooter">
                <span className="ttag">RAG · EMBEDDINGS · GROQ</span>
                <span className="tarrow">→</span>
              </div>
            </a>
            {[
              {
                icon: "📋",
                title: "Release Notes Generator",
                desc: "Transform raw engineering changelogs into structured, audience-ready release notes. Handles tone, format, and targeting automatically.",
                link: builtProjects[2].url,
                tag: "GROQ · AI GENERATION",
              },
              {
                icon: "✍️",
                title: "Style Guide Enforcer",
                desc: "Paste a document and check it against a style guide. AI flags violations and suggests rewrites for cleaner, more consistent documentation.",
              },
              {
                icon: "📊",
                title: "Doc Complexity Scorer",
                desc: "Analyze readability, jargon density, and sentence complexity. Get AI-powered suggestions to simplify content for your target audience.",
                link: builtProjects[1].url,
                tag: "MSTP · GROQ · AI ANALYSIS",
              },
            ].map((t) =>
              t.link ? (
                <a key={t.title} href={t.link} className={`tool-card`}>
                  <div className="ticon">{t.icon}</div>
                  <h3 className="ttitle">{t.title}</h3>
                  <p className="tdesc">{t.desc}</p>
                  <div className="tfooter">
                    <span className="ttag">
                      {(t as { tag?: string }).tag || "LIVE"}
                    </span>
                    <span className="tarrow">→</span>
                  </div>
                </a>
              ) : (
                <div key={t.title} className={`tool-card tool-wip`}>
                  <div className="ticon">{t.icon}</div>
                  <h3 className="ttitle">{t.title}</h3>
                  <p className="tdesc">{t.desc}</p>
                  <div className="tfooter">
                    <span className="wip-badge">COMING SOON</span>
                  </div>
                </div>
              ),
            )}
          </div>
        </div>
      </section>

      {/* PORTFOLIO */}
      <section id="portfolio">
        <div className="panel-content">
          <p className="label">Work samples</p>
          <h2 className="stitle">Documentation, In-App &amp; Video</h2>
          <p className="tools-intro">
            Documentation sites I&apos;ve built and managed, in-app
            announcements I&apos;ve designed and launched, and videos I&apos;ve
            produced.
          </p>

          <div className="collections" role="group" aria-label="Work samples">
            {["Documentation", "In-app announcements", "Video production"].map(
              (name, i) => (
                <button
                  type="button"
                  key={name}
                  aria-pressed={collection === i}
                  onClick={() => setCollection(i)}
                >
                  {name}
                </button>
              ),
            )}
          </div>
          <div hidden={collection !== 0} className="portfolio-docs">
            <p className="portfolio-sublabel">Documentation</p>
            <div className="docs-grid">
              <a
                href="https://support.gainsight.com/PX"
                target="_blank"
                rel="noopener noreferrer"
                className="doc-card"
              >
                <div className="doc-card-top">
                  <div
                    className="doc-logo"
                    style={{ background: "#e8f5e9", color: "#2e7d32" }}
                  >
                    G
                  </div>
                  <div>
                    <div className="doc-company">Gainsight PX</div>
                    <PortfolioRole company="Gainsight" />
                  </div>
                </div>
                <p className="doc-desc">
                  Manage the entire Gainsight support site (200K+ monthly users)
                  and lead a team of writers. Personally author and maintain all
                  PX documentation — release notes, feature guides, and
                  onboarding content published every sprint.
                </p>
                <div className="doc-tags">
                  <span className="doc-tag">Help Center</span>
                  <span className="doc-tag">Release Notes</span>
                  <span className="doc-tag">Team Management</span>
                  <span className="doc-tag">200K+ Users</span>
                </div>
                <div className="doc-link">support.gainsight.com/PX →</div>
              </a>
              <a
                href="https://www.jdomni.com/support"
                target="_blank"
                rel="noopener noreferrer"
                className="doc-card"
              >
                <div className="doc-card-top">
                  <div
                    className="doc-logo"
                    style={{ background: "#fce4ec", color: "#c62828" }}
                  >
                    J
                  </div>
                  <div>
                    <div className="doc-company">JD Omni · Justdial</div>
                    <PortfolioRole company="Justdial" />
                  </div>
                </div>
                <p className="doc-desc">
                  Established JD Omni’s documentation and designed its information
                  architecture. Recruited and informally managed writers as the
                  product grew.
                </p>
                <div className="doc-tags">
                  <span className="doc-tag">Built from Scratch</span>
                  <span className="doc-tag">Information Architecture</span>
                  <span className="doc-tag">Hiring & Mentoring</span>
                </div>
                <div className="doc-link">jdomni.com/support →</div>
              </a>
            </div>
          </div>

          <div hidden={collection !== 1} className="portfolio-docs">
            <h3 className="portfolio-sublabel">In-App Release Announcements</h3>
            <p className="portfolio-video-note">
              I built the HTML and CSS design from scratch in Gainsight PX. Five
              products use it to bring the most important updates to users&apos;
              attention as they work in the product.
            </p>
            <p className="portfolio-video-note">
              For each release, I work with Product Operations to pick the top
              five or six updates, then turn the release notes into short in-app
              copy. I partner with Product Marketing on copy review and
              graphics, then QA, test, and launch each announcement. I&apos;ve
              also used Whatfix and Pendo for digital adoption.
            </p>
            <div className="docs-grid">
              {announcements.map((video) => (
                <PortfolioVideo
                  key={video.id}
                  {...video}
                  type="Gainsight PX"
                  onPlay={playVideo}
                />
              ))}
            </div>
          </div>

          {/* Videos */}
          <div hidden={collection !== 2} className="portfolio-videos">
            <p className="portfolio-sublabel">Video Production</p>
            <p className="portfolio-video-note">
              Scripted, recorded, voiced, edited in Adobe Premiere Pro, and
              published — end to end.
            </p>
            <div hidden={showMoreVideos} className="videos-grid">
              {[
                {
                  id: "ViuQEekACQg",
                  title: "Lease Rebook Workflow",
                  type: "Tutorial",
                },
                {
                  id: "ZwfV7bQLpJk",
                  title: "Logging into LeaseWave",
                  type: "Tutorial",
                },
                {
                  id: "KwDfSn5taXk",
                  title: "OKR Explainer",
                  type: "Org Video",
                },
                {
                  id: "tfKBH9tMhGk",
                  title: "Guidelines for Manager Evaluation",
                  type: "Org Video",
                },
                {
                  id: "4LcyQc4sgWY",
                  title: "Making Payments in Customer Portal",
                  type: "Tutorial",
                },
              ].map((v) => (
                <PortfolioVideo key={v.id} {...v} onPlay={playVideo} />
              ))}
            </div>

            {showMoreVideos && (
              <div className="videos-grid videos-grid-more">
                {[
                  {
                    id: "pmdIwS6xEdo",
                    title: "Accessing LeaseWave Journeys",
                    type: "Tutorial",
                  },
                  {
                    id: "hO-6b0bQj9I",
                    title: "POSH Overview",
                    type: "Org Video",
                  },
                  {
                    id: "c1i2ChRCiDM",
                    title: "Writing an Effective Feedback",
                    type: "Org Video",
                  },
                  {
                    id: "iH1T5swN6O4",
                    title: "Annual Review Process",
                    type: "Org Video",
                  },
                  {
                    id: "wgqQo3RvdBw",
                    title: "Having Effective Meetings",
                    type: "Org Video",
                  },
                  {
                    id: "Fy5sgsjCp3U",
                    title: "Introduction to Leasing MQ",
                    type: "Tutorial",
                  },
                ].map((v) => (
                  <PortfolioVideo key={v.id} {...v} onPlay={playVideo} />
                ))}
              </div>
            )}
            <button
              type="button"
              className="show-more-btn"
              onClick={() => setShowMoreVideos(!showMoreVideos)}
            >
              {showMoreVideos ? "← Previous 5 videos" : "Next 6 videos →"}
            </button>
          </div>
        </div>
      </section>

      <dialog
        ref={videoDialogRef}
        className="video-dialog"
        aria-labelledby="video-dialog-title"
        onClose={() => setActiveVideo(null)}
      >
        <div className="video-dialog-header">
          <h2 id="video-dialog-title">{activeVideo?.title}</h2>
          <button type="button" onClick={() => videoDialogRef.current?.close()}>
            Close
          </button>
        </div>
        {activeVideo && (
          <>
            <iframe
              src={`https://www.youtube.com/embed/${activeVideo.id}?autoplay=1&playsinline=1`}
              title={activeVideo.title}
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
            <a
              className="doc-link video-dialog-fallback"
              href={`https://www.youtube.com/watch?v=${activeVideo.id}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open on YouTube ↗
            </a>
          </>
        )}
      </dialog>
    </>
  );
}
