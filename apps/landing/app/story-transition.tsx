"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { ReactNode } from "react";

type Destination = "/about-story" | "/#about" | "/#career";
let pending:
  { to: Destination; ready: () => void; next?: () => void } | undefined;

// Capture the destination only once its header and scroll position agree.
export function storyReady(to: Destination) {
  if (pending?.to === to) pending.ready();
}

export function navigateStory(to: Destination, navigate: () => void) {
  if (pending) {
    // A new gesture on the incoming page can arrive before the slide ends.
    if (pending.to === "/about-story" && to !== pending.to) {
      pending.next = () => navigateStory(to, navigate);
    }
    return;
  }
  if (
    !document.startViewTransition ||
    matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    navigate();
    return;
  }
  const root = document.documentElement;
  root.dataset.storyDirection = to === "/#about" ? "back" : "forward";
  let ready!: () => void;
  const mounted = new Promise<void>((resolve) => {
    ready = resolve;
  });
  pending = { to, ready };
  const transition = document.startViewTransition(() => {
    navigate();
    return mounted;
  });
  // Don't keep a frozen frame if the route is slow or fails to load.
  const timeout = window.setTimeout(ready, 1200);
  transition.finished.finally(() => {
    clearTimeout(timeout);
    const next = pending?.next;
    pending = undefined;
    delete root.dataset.storyDirection;
    next?.();
  });
}

export function StoryLink({
  href,
  className,
  children,
}: {
  href: Destination;
  className?: string;
  children: ReactNode;
}) {
  const router = useRouter();
  return (
    <Link
      href={href}
      className={className}
      onNavigate={(e) => {
        e.preventDefault();
        navigateStory(href, () => router.push(href));
      }}
    >
      {children}
    </Link>
  );
}
