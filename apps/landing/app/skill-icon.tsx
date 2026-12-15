const icons: Record<string, string> = {
  Leadership:
    "M15 21v-2a5 5 0 0 0-5-5H7a5 5 0 0 0-5 5v2 M12 7a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0 M16 4a3.5 3.5 0 0 1 0 7 M18 14a5 5 0 0 1 4 5v2",
  Content: "M12 3 2 8l10 5 10-5z M2 12l10 5 10-5 M2 16l10 5 10-5",
  AI: "M10 4Q11 12 18 13 11 14 10 22 9 14 2 13 9 12 10 4Z M19 2v6 M16 5h6",
  "Digital adoption": "M3 4h18v16H3z M3 9h18 M9 9v11",
  "Media & learning": "M2 6h13v12H2z M15 10l7-4v12l-7-4",
  Data: "M3 3v18h18 M8 16v-5 M13 16V5 M18 16V8",
};
export default function Icon({ name }: { name: string }) {
  return (
    <span className="skill-icon">
      <svg
        width="19"
        height="19"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
        strokeLinecap="round"
        viewBox="0 0 24 24"
        aria-hidden
      >
        <path d={icons[name]} />
      </svg>
    </span>
  );
}
