"use client";
import { useState } from "react";
import type { skillAreas as areas } from "@/content/skills";
import Icon from "./skill-icon";
import "./skills.css";

const views = ["skills", "tools"] as const;

export default function Skills({ skillAreas }: { skillAreas: typeof areas }) {
  const [view, setView] = useState<"skills" | "tools">("skills");
  return (
    <section id="skills" aria-labelledby="skills-heading">
      <div className="panel-content">
        <div className="skills-top">
          <h2 id="skills-heading" className="stitle">
            Skills <em>in practice</em>
          </h2>
          <div
            className="skills-switch"
            role="group"
            aria-label="Show skills or tools"
          >
            {views.map((key) => (
              <button
                key={key}
                aria-pressed={view === key}
                onClick={() => setView(key)}
              >
                {key === "skills" ? "Skills" : "Tools"}
              </button>
            ))}
          </div>
        </div>
        <div className="skills-grid">
          {skillAreas.map((area) => (
            <div
              className="skill-area"
              data-group={area.group}
              key={area.group}
            >
              <h3>
                <Icon name={area.group} />
                {area.title}
              </h3>
              <p>{area.example}</p>
              <div className="skills-tags">
                {views.map((key) => (
                  <ul
                    key={key}
                    aria-hidden={view !== key}
                    aria-label={area.title + " " + key}
                  >
                    {area[key].map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
