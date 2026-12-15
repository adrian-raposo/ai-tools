import { panelWheel } from "./panel-wheel";
import { useEffect, useState } from "react";
import { panels } from "@/content/profile";

export function usePanels(classic: boolean) {
  const [active, setActive] = useState(0);
  function jump(i: number) {
    const panel = document.getElementById(panels[i]?.id);
    if (!panel) return;
    const far = Math.abs(panel.getBoundingClientRect().left) > innerWidth * 1.5;
    panel.scrollIntoView({
      inline: "start",
      block: "start",
      behavior:
        far || matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
    });
  }
  useEffect(() => {
    const strip = document.getElementById("sections")!;
    const pages = Array.from(
      strip.querySelectorAll<HTMLElement>(":scope > section"),
    );
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let current = -1,
      horizontal = false;
    function update() {
      // A scroll event can arrive while Next unmounts the portfolio.
      if (!strip.isConnected) return;
      const position = horizontal
        ? strip.scrollLeft / strip.clientWidth
        : pages.reduce(
            (index, el, i) =>
              el.getBoundingClientRect().top <= innerHeight * 0.45 ? i : index,
            0,
          );
      const x = Math.min(pages.length - 1, Math.max(0, position));
      document.getElementById("progress")!.style.width =
        ((x + 1) / pages.length) * 100 + "%";
      if (current === Math.round(x)) return;
      current = Math.round(x);
      setActive(current);
      const hash = current === 0 ? "" : "#" + pages[current].id;
      if (location.hash !== hash)
        history.replaceState(
          history.state,
          "",
          hash || location.pathname + location.search,
        );
    }
    function followHash() {
      const hash = ["#how", "#chat"].includes(location.hash)
        ? "#about"
        : location.hash;
      const panel = pages.find((p) => "#" + p.id === hash) || pages[0];
      panel.scrollIntoView({
        inline: "start",
        block: "start",
        behavior: "instant",
      });
      update();
    }
    function setup() {
      horizontal = !classic && !reduced.matches;
      strip.classList.toggle("horizontal", horizontal);
      followHash();
    }
    function step(direction: number) {
      jump(current + direction);
    }
    const handleWheel = panelWheel(step, (event, direction) => {
      const nested = (event.target as Element).closest<HTMLElement>(
        "textarea",
      );
      return [nested, pages[current]].some(
        (el) =>
          el &&
          (direction > 0
            ? el.scrollTop + el.clientHeight < el.scrollHeight - 3
            : el.scrollTop > 1),
      );
    });
    function onWheel(event: WheelEvent) {
      if (!horizontal || event.ctrlKey) return;
      const target = event.target;
      if (target instanceof Element) {
        const card = target.closest("#skill-pane, .role-details");
        const body = card?.querySelector<HTMLElement>(
          ".details:not([inert]) .skill-body, .role-body",
        );
        if (body && body.scrollHeight > body.clientHeight) {
          // The body contains native scrolling at both ends. Also protect
          // the fixed header and padding from moving the outer strip.
          if (!body.contains(target)) event.preventDefault();
          return;
        }
      }
      handleWheel(event);
    }

    function onKey(event: KeyboardEvent) {
      if (event.target instanceof Element && event.target.closest(".tiles"))
        return;
      if (
        !horizontal ||
        event.altKey ||
        event.ctrlKey ||
        event.metaKey ||
        event.defaultPrevented ||
        document.querySelector("dialog[open]") ||
        (event.target as HTMLElement).closest(
          "input, textarea, select, [contenteditable]",
        )
      )
        return;
      if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
        event.preventDefault();
        step(event.key === "ArrowRight" ? 1 : -1);
      }
    }

    setup();
    reduced.addEventListener("change", setup);
    window.addEventListener("hashchange", followHash);
    window.addEventListener("scroll", update);
    strip.addEventListener("scroll", update);
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKey);
    return () => {
      reduced.removeEventListener("change", setup);
      window.removeEventListener("hashchange", followHash);
      window.removeEventListener("scroll", update);
      strip.removeEventListener("scroll", update);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKey);
    };
  }, [classic]);
  return { active, jump };
}
