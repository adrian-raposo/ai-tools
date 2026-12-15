import { StoryLink } from "../story-transition";
import StoryNavigation from "./navigation";
import Chapters from "./chapters";
import "./story.css";

export const metadata = {
  title: "How I work | Adrian Raposo",
  robots: { index: false, follow: false },
};

export default function Story() {
  return (
    <main className="story">
      <StoryNavigation />
      <div className="story-bar">
        <strong>Adrian Raposo</strong>
        <StoryLink href="/#about">← Back to About me</StoryLink>
      </div>
      <div className="story-lead">
        <div>How I work</div>
        <h1>
          I like being a{" "}
          <em>
            beginner.
            <svg viewBox="0 0 300 18" preserveAspectRatio="none" aria-hidden>
              <path
                d="M3 15Q104 -3 296 9Q215 7 165 15"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
              />
            </svg>
          </em>
        </h1>
        <p>
          It keeps me patient with the person who’s about to ask their first
          question.
        </p>
      </div>
      <Chapters />
      <p className="story-end">
        The longer I lead a team, the more comfortable I get saying{" "}
        <em>“I don’t know yet. Let’s try it.”</em>
      </p>
    </main>
  );
}
