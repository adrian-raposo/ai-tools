import { useState } from "react";
import { panels } from "@/content/profile";
import Modal from "./modal";
export default function Palette({
  close,
  choose,
  ask,
}: {
  close: () => void;
  choose: (i: number) => void;
  ask: () => void;
}) {
  const [q, setQ] = useState("");
  const [cursor, setCursor] = useState(0);
  const results = [
    ...panels.map(({ name }, i) => ({ name, run: () => choose(i) })),
    { name: "Ask the AI", run: ask },
  ].filter((x) => x.name.toLowerCase().includes(q.toLowerCase()));
  return (
    <Modal title="Jump to…" palette close={close}>
      <input
        aria-label="Find a section"
        placeholder="Search by role, company or section"
        value={q}
        onChange={(e) => {
          setQ(e.target.value);
          setCursor(0);
        }}
        onKeyDown={(e) => {
          if (!results.length) return;
          if (e.key === "Enter") results[cursor].run();
          if (["ArrowUp", "ArrowDown"].includes(e.key)) {
            e.preventDefault();
            setCursor(
              (cursor + (e.key === "ArrowUp" ? -1 : 1) + results.length) %
                results.length,
            );
          }
        }}
      />
      {results.map(({ name, run }, i) => (
        <button
          className={cursor === i ? "selected" : ""}
          key={name}
          onClick={run}
        >
          {name}
        </button>
      ))}
      {!results.length && <p>No matching sections</p>}
    </Modal>
  );
}
