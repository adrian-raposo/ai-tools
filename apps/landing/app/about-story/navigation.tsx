"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { storyReady, navigateStory } from "../story-transition";
import { panelWheel } from "../panel-wheel";

export default function StoryNavigation() {
  const router = useRouter();
  useEffect(() => {
    document.documentElement.dataset.theme = localStorage.theme || "";
    storyReady("/about-story");
    function go(direction: number) {
      const destination = direction > 0 ? "/#career" : "/#about";
      navigateStory(destination, () => router.replace(destination));
    }
    function canReadMore(direction: number) {
      const page = document.scrollingElement ?? document.documentElement;
      return direction > 0
        ? page.scrollTop + page.clientHeight < page.scrollHeight - 2
        : page.scrollTop > 1;
    }
    const wheel = panelWheel(
      go,
      (event, direction) =>
        Math.abs(event.deltaY) >= Math.abs(event.deltaX) &&
        canReadMore(direction),
      true,
    );
    function key(event: KeyboardEvent) {
      if (
        event.altKey ||
        event.ctrlKey ||
        event.metaKey ||
        event.defaultPrevented
      )
        return;
      const forward = ["ArrowRight", "ArrowDown", "PageDown"].includes(
        event.key,
      );
      if (!forward && !["ArrowLeft", "ArrowUp", "PageUp"].includes(event.key))
        return;
      const direction = forward ? 1 : -1;
      if (
        !["ArrowLeft", "ArrowRight"].includes(event.key) &&
        canReadMore(direction)
      )
        return;
      event.preventDefault();
      if (!event.repeat) go(direction);
    }
    window.addEventListener("wheel", wheel, { passive: false });
    window.addEventListener("keydown", key);
    return () => {
      window.removeEventListener("wheel", wheel);
      window.removeEventListener("keydown", key);
    };
  }, [router]);
  return null;
}
