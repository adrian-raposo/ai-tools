"use client";

import { useRef, useState } from "react";
import { roles } from "@/content/profile";

type Role = (typeof roles)[number];

function RoleDetails({
  role,
  close,
  expanded,
}: {
  role: Role;
  close: () => void;
  expanded: boolean;
}) {
  const body = useRef<HTMLDivElement>(null);
  const topics = Object.entries(role.responsibilities);
  const [topic, setTopic] = useState(0);
  const id = "experience-" + role.version.replace(".", "-");
  function jump(index: number) {
    const el = body.current!;
    const heading = el.querySelectorAll("h4")[index];
    el.scrollTop = heading.offsetTop;
    setTopic(index);
  }
  return (
    <div
      hidden={!expanded}
      className="role-details"
      id={id}
      role="region"
      aria-labelledby={id + "-title"}
    >
      <div className="role-top">
        <div className="role-heading">
          <h3 id={id + "-title"}>{role.company}</h3>
          {role.sample && (
            <a href={role.sample.url} target="_blank" rel="noreferrer">
              {role.sample.name} ↗
            </a>
          )}
          <button type="button" aria-label="Close role details" onClick={close}>
            ×
          </button>
        </div>
        <p>{role.highlight}</p>
        {topics.length > 3 && (
          <label className="role-jump">
            Jump to
            <select
              value={topic}
              onChange={(e) => jump(Number(e.target.value))}
            >
              {topics.map(([name], i) => (
                <option value={i} key={name}>
                  {name}
                </option>
              ))}
            </select>
          </label>
        )}
      </div>
      <div
        className="role-body"
        tabIndex={0}
        ref={body}
        role="group"
        aria-label={role.company + " responsibilities"}
        onScroll={(e) => {
          if (topics.length <= 3) return;
          const el = e.currentTarget;
          const headings = [...el.querySelectorAll("h4")];
          const index = headings.reduce(
            (n, h, i) => (h.offsetTop <= el.scrollTop + 8 ? i : n),
            0,
          );
          setTopic(
            el.scrollHeight - el.clientHeight - el.scrollTop < 2
              ? topics.length - 1
              : index,
          );
        }}
      >
        {topics.map(([name, lines]) => (
          <div className="role-topic" key={name}>
            <h4>{name}</h4>
            <ul>
              {lines.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Career() {
  const [open, setOpen] = useState<number | null>(null);
  const buttons = useRef<HTMLButtonElement[]>([]);
  const selected = open === null ? null : roles[open];
  function close() {
    if (open !== null) buttons.current[open].focus({ preventScroll: true });
    setOpen(null);
  }
  return (
    <section
      id="career"
      aria-labelledby="career-heading"
      onKeyDown={(e) => {
        if (e.key === "Escape" && selected) close();
      }}
    >
      <div className="panel-content">
        <p className="label">Professional experience</p>
        <h2 className="stitle" id="career-heading">
          Career timeline
        </h2>
        <div className="career-layout" data-expanded={!!selected}>
          <ol className="timeline">
            {roles.map((role, i) => {
              const expanded = open === i;
              return (
                <li key={role.version} className="job">
                  <h3>
                    <button
                      type="button"
                      className="job-toggle"
                      aria-expanded={expanded}
                      aria-controls={
                        "experience-" + role.version.replace(".", "-")
                      }
                      ref={(el) => {
                        if (el) buttons.current[i] = el;
                      }}
                      onClick={() => (expanded ? close() : setOpen(i))}
                    >
                      <span className="job-version">{role.version}</span>
                      <span className="job-identity">
                        <strong>{role.company}</strong>
                        <span className="job-dates">{role.dates}</span>
                      </span>
                      <span className="job-title">
                        {role.title}
                        {role.promotedFrom && (
                          <span className="promotion">
                            ↑ Promoted from {role.promotedFrom}
                          </span>
                        )}
                      </span>
                      <span className="job-summary">{role.highlight}</span>
                      <span className="job-sign" aria-hidden>
                        {expanded ? "−" : "+"}
                      </span>
                    </button>
                  </h3>
                  <RoleDetails
                    key={String(expanded)}
                    role={role}
                    close={close}
                    expanded={expanded}
                  />
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
