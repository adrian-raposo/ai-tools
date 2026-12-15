"use client";
import { useEffect, useState, type ReactNode } from "react";
import { storyReady } from "./story-transition";
import Link from "next/link";
import dynamic from "next/dynamic";
import { panels, profile } from "@/content/profile";
import { usePanels } from "./usePanels";
const Drawer = dynamic(() => import("./drawer"), { ssr: false });
const Palette = dynamic(() => import("./palette"), { ssr: false });
// Retain the reading mode across client-side trips to the story page.
let classicView = false;

export default function Shell({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState("");
  const [question, setQuestion] = useState("");
  const [classic, setClassic] = useState(classicView);
  const { active, jump } = usePanels(classic);
  const deep = active > 0;
  useEffect(() => {
    const id = panels[active].id;
    if (id === "about" || id === "career") storyReady(`/#${id}`);
  }, [active]);
  useEffect(() => {
    document.documentElement.dataset.theme = localStorage.theme || "";
    function key(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setQuestion("");
        setMode((m) => (m ? "" : "palette"));
      }
    }
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }, []);
  function theme() {
    const root = document.documentElement;
    root.dataset.theme =
      getComputedStyle(root).colorScheme === "dark" ? "light" : "dark";
    localStorage.theme = root.dataset.theme;
  }
  return (
    <div
      className={
        "home" + (deep ? " browsing" : "") + (classic ? " classic" : "")
      }
      onClick={(e) => {
        const link = (e.target as HTMLElement).closest<HTMLAnchorElement>(
          'a[href="#about"]',
        );
        if (link?.closest(".actions") && !e.metaKey && !e.ctrlKey) {
          e.preventDefault();
          jump(1);
          return;
        }
        const trigger = (e.target as HTMLElement).closest<HTMLElement>(
          "[data-action]",
        );
        if (trigger?.dataset.action) {
          setQuestion(trigger.dataset.question || "");
          setMode(trigger.dataset.action);
        }
      }}
    >
      <header>
        <div className="wrap top">
          <Link
            className="brand"
            href="/"
            onClick={(e) => {
              if (!e.metaKey && !e.ctrlKey) {
                e.preventDefault();
                jump(0);
              }
            }}
            aria-label="adrian.docs – Adrian Raposo snapshot"
          >
            <svg width="30" height="32" viewBox="0 0 30 32" aria-hidden>
              <path fill="currentColor" d="M2 2h17l9 9v19H2z" />
              <path fill="white" opacity=".6" d="M18 2v10h10" />
              <path stroke="white" strokeWidth="2" d="M8 17h14M8 22h9" />
            </svg>
            adrian.docs
          </Link>
          <span className="crumb">
            / &nbsp;{deep ? panels[active].name : "Snapshot"}
          </span>
          <div className="controls">
            {deep ? (
              <>
                <button onClick={() => jump(0)}>← Snapshot</button>
                <button
                  className="view interactive"
                  onClick={() => {
                    classicView = !classic;
                    setClassic(classicView);
                  }}
                >
                  {classic ? "Horizontal view" : "Classic view"}
                </button>
                <button
                  className="key interactive"
                  data-action="palette"
                  aria-label="⌘ K – Search panels"
                >
                  ⌘ K
                </button>
              </>
            ) : (
              <>
                <div className="header-links">
                  <a href={profile.contacts[0][1]}>{profile.contacts[0][0]}</a>
                  <a
                    className="social"
                    href={profile.contacts[1][1]}
                    title="LinkedIn"
                    aria-label="LinkedIn"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      width="18"
                      height="18"
                      fill="currentColor"
                      aria-hidden
                    >
                      <path d="M3 2h18a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1Z" />
                      <path
                        fill="var(--bg)"
                        d="M5 9h3v10H5z M8.2 6a1.7 1.7 0 1 1-3.4 0 1.7 1.7 0 1 1 3.4 0 M10 9h3v1.4c2-3 6.2-2 6.2 2.6v6h-3v-5.5c0-2.7-3.2-2.7-3.2 0V19h-3z"
                      />
                    </svg>
                  </a>
                  <a
                    className="social"
                    href={profile.contacts[2][1]}
                    title="GitHub"
                    aria-label="GitHub"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      width="19"
                      height="19"
                      fill="currentColor"
                      aria-hidden
                    >
                      <path d="M12 1a11 11 0 0 0-3.5 21.4c.6.1.8-.2.8-.6v-2.1c-3.2.7-3.9-1.3-3.9-1.3-.5-1.3-1.3-1.6-1.3-1.6-1-.7.1-.7.1-.7 1.1.1 1.7 1.2 1.7 1.2 1 1.8 2.7 1.3 3.4 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.6 0-1.2.4-2.2 1.2-3-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1a11 11 0 0 1 5.6 0c2.2-1.3 3.2-1 3.2-1 .6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3 0 4.3-2.7 5.3-5.3 5.6.5.4.8 1.1.8 2.1v3c0 .4.2.7.8.6A11 11 0 0 0 12 1Z" />
                    </svg>
                  </a>
                </div>
                <b>{profile.name}</b>
              </>
            )}
            <button
              className="theme interactive"
              aria-label="Switch color theme"
              onClick={theme}
            >
              ◐
            </button>
            {deep && (
              <button className="btn primary interactive" data-action="ask">
                {profile.ask}
              </button>
            )}
          </div>
        </div>
      </header>
      {children}
      <nav aria-label="Portfolio sections" hidden={!deep}>
        <div id="progress" />
        {panels.map(({ name, id }, i) => (
          <a
            key={id}
            href={"#" + id}
            aria-current={i === active ? "location" : undefined}
            onClick={(e) => {
              if (!e.metaKey && !e.ctrlKey) {
                e.preventDefault();
                jump(i);
              }
            }}
          >
            {name.split(" · ")[0]}
          </a>
        ))}
      </nav>
      {mode === "palette" ? (
        <Palette
          close={() => setMode("")}
          choose={(i) => {
            setMode("");
            jump(i);
          }}
          ask={() => setMode("ask")}
        />
      ) : (
        mode && (
          <Drawer
            question={question}
            initial={mode}
            close={() => setMode("")}
          />
        )
      )}
    </div>
  );
}
