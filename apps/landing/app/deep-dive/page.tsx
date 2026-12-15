"use client";
import Link from "next/link";
import { useEffect } from "react";

// Preserve links shared from the standalone career changelog.
export default function DeepDive() {
  useEffect(() => {
    const redirects: Record<string, string> = {
      readme: "about",
      "case-studies": "portfolio",
      "ai-tools": "tools",
      "v6-0": "contact",
    };
    const hash = location.hash.slice(1);
    location.replace(
      "/#" +
        (redirects[hash] ?? (/^v[1-5]-0$/.test(hash) ? "career" : "about")),
    );
  }, []);
  return <Link href="/#about">Continue to About →</Link>;
}
