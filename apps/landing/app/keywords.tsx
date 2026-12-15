"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  builtProjects,
  type keywords as items,
  profile,
} from "@/content/profile";

import Icon from "./skill-icon";
export default function Keywords({ keywords }: { keywords: typeof items }) {
  const groups = useMemo(
    () =>
      [...new Set(keywords.map((k) => k.group))].map((name) => {
        const skills = keywords.filter((k) => k.group === name);
        return {
          name,
          skills,
          preview: skills.slice(0, name === "Leadership" ? 3 : 2),
        };
      }),
    [keywords],
  );

  const aiIndex = groups.findIndex((group) => group.name === "AI");

  const [active, select] = useState(-1);
  const built = useRef<HTMLHeadingElement>(null);
  const [showBuilt, setShowBuilt] = useState(false);
  function openGroup(index: number, projects = false) {
    setShowBuilt(projects);
    select(index);
  }
  const tiles = useRef<HTMLButtonElement[]>([]);
  const headings = useRef<HTMLHeadingElement[]>([]);
  function close() {
    select(-1);
    tiles.current[active]?.focus();
  }
  useEffect(() => {
    if (active < 0) return;
    const target = showBuilt ? built.current! : headings.current[active];
    const body = target
      .closest(".details")!
      .querySelector<HTMLElement>(".skill-body")!;
    body.scrollTop = showBuilt
      ? target.getBoundingClientRect().top -
        body.getBoundingClientRect().top +
        body.scrollTop
      : 0;
    function updateHint() {
      const remaining = body.scrollHeight - body.clientHeight - body.scrollTop;
      body.toggleAttribute("data-more", remaining > 1);
    }
    const observer = new ResizeObserver(updateHint);
    observer.observe(body);
    for (const child of body.children) observer.observe(child);
    body.addEventListener("scroll", updateHint, { passive: true });
    updateHint();
    target.focus({ preventScroll: true });
    if (matchMedia("(max-width:1099px)").matches)
      target.scrollIntoView({ block: "center" });
    function escape(e: KeyboardEvent) {
      if (
        e.key === "Escape" &&
        !document.querySelector("#sections.horizontal")?.scrollLeft &&
        !document.querySelector("dialog[open]")
      ) {
        select(-1);
        tiles.current[active].focus();
      }
    }
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("keydown", escape);
      body.removeEventListener("scroll", updateHint);
      observer.disconnect();
      body.removeAttribute("data-more");
    };
  }, [active, showBuilt]);
  return (
    <>
      <aside className="glance info-card">
        <h2 className="label">At a glance</h2>
        <ul className="facts">
          {profile.facts.map(([value, label], i) => (
            <li key={label}>
              {i === profile.facts.length - 1 ? (
                <button
                  className="built-shortcut"
                  aria-controls="skill-pane"
                  aria-expanded={active === aiIndex}
                  onClick={() => openGroup(aiIndex, true)}
                >
                  <strong>{value}</strong>
                  {label}
                  <span aria-hidden>↗</span>
                </button>
              ) : (
                <>
                  <strong>{value}</strong>
                  {label}
                </>
              )}
            </li>
          ))}
        </ul>
        <p className="skill-hint">{profile.keywordHint}</p>
      </aside>
      <div className="tiles" role="group" aria-label="Skill areas">
        {groups.map(({ name, skills, preview }, i) => (
          <button
            className="tile"
            key={name}
            data-group={name}
            ref={(el) => {
              if (el) tiles.current[i] = el;
            }}
            aria-controls="skill-pane"
            aria-expanded={i === active}
            onClick={() => (active === i ? close() : openGroup(i))}
            onKeyDown={(e) => {
              if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
              e.preventDefault();
              tiles.current[
                (i + groups.length + (e.key === "ArrowRight" ? 1 : -1)) %
                  groups.length
              ].focus();
            }}
          >
            <span className="tile-title">
              <Icon name={name} />
              {name}
            </span>
            <span className="previews">
              {preview.map((skill) => (
                <span className="chip" key={skill.label}>
                  {skill.label}
                </span>
              ))}
            </span>
            <span className="tile-base">
              {skills.length > preview.length &&
                "+" + (skills.length - preview.length) + " more"}
              <span aria-hidden>{i === active ? "−" : "↗"}</span>
            </span>
          </button>
        ))}
      </div>
      <div
        id="skill-pane"
        role="region"
        aria-label="Skill details"
        aria-live="polite"
        data-group={groups[active]?.name}
        className="info-card"
        inert={active < 0}
      >
        {groups.map(({ name, skills }, i) => (
          <div className="details" key={name} inert={active !== i}>
            <div className="detail-header">
              <Icon name={name} />
              <h2
                tabIndex={-1}
                ref={(el) => {
                  if (el) headings.current[i] = el;
                }}
              >
                {name}
              </h2>
              <small>{skills.length} skills</small>
              <button aria-label="Close skill details" onClick={close}>
                ×
              </button>
            </div>
            <div
              className="skill-body"
              role="group"
              aria-label={name + " evidence"}
              tabIndex={0}
            >
              {skills.map((k) => (
                <div className="skill" key={k.label}>
                  <div>
                    <h3>{k.label}</h3>
                    <p>{k.evidence}</p>
                  </div>
                  <button
                    data-action="ask"
                    data-question={k.prompt}
                    aria-label={"Ask AI about " + k.label}
                  >
                    Ask AI ↗
                  </button>
                </div>
              ))}
              {name === "AI" && (
                <div className="built">
                  <h3 ref={built} tabIndex={-1}>
                    Built ({builtProjects.length})
                  </h3>
                  <ol>
                    {builtProjects.map((project) => (
                      <li key={project.name}>
                        {"url" in project ? (
                          <a
                            href={project.url}
                            target="_blank"
                            rel="noreferrer"
                          >
                            {project.name} ↗
                          </a>
                        ) : "action" in project ? (
                          <button data-action={project.action}>
                            {project.name} ↗
                          </button>
                        ) : (
                          <strong>{project.name}</strong>
                        )}
                        <p>{project.description}</p>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </div>
            <span className="skill-more" aria-hidden="true">
              Scroll for more ↓
            </span>
          </div>
        ))}
      </div>
    </>
  );
}
