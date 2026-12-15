"use client";
import { StoryLink } from "./story-transition";
import { useState } from "react";
import { about, profile } from "@/content/profile";
import "./about.css";

export default function About() {
  const [query, setQuery] = useState("");
  return (
    <section id="about" aria-labelledby="about-heading">
      <div className="panel-content editorial-view">
        <div className="about-intro">
          <h2 id="about-heading" className="label">
            About me
          </h2>
          <h3>
            {about.headline}
            <br />
            <em>{about.secondLine}</em>
          </h3>
          <p>{about.intro}</p>
          <StoryLink href="/about-story" className="btn">
            Read more about how I work →
          </StoryLink>
        </div>
        <div className="about-ai">
          <h2>Ask my AI</h2>
          <p>Ask about my background, how I work, or what I’ve built.</p>
          <form onSubmit={(e) => e.preventDefault()}>
            <input
              aria-label="Question about Adrian"
              maxLength={1500}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ask something about Adrian…"
            />
            <button
              className="btn primary"
              type="submit"
              data-action="ask"
              data-question={query.trim()}
              disabled={!query.trim()}
            >
              Ask →
            </button>
          </form>
          <button className="compare" data-action="compare">
            Compare me to a job description ↗
          </button>
          <div className="questions">
            {profile.prompts.map((group) => (
              <div key={group.label}>
                <h3 className="label">{group.label}</h3>
                {group.items.map((q) => (
                  <button
                    className="prompt"
                    key={q}
                    data-action="ask"
                    data-question={q}
                  >
                    {q}
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
