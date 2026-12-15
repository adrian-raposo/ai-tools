const chapters = [
  {
    title: "Finding my voice",
    body: "I started out editing other people’s words at Packt. At Odessa, I had to say my own out loud. I learned to script, narrate and edit training videos about leasing. Try explaining a complicated workflow in one breath. You get very good at spotting where a sentence needs to end.",
    drawing: (
      <>
        <rect x="44" y="10" width="32" height="52" rx="16" fill="var(--card)" />
        <path d="M36 42a24 24 0 0 0 48 0M60 70v12m-15 0h30M45 26h10m-10 8h10m-10 8h10M75 26H65m10 8H65m10 8H65" />
        <path
          stroke="var(--blue)"
          d="M12 36v6m7-15v24m7-19v14m68-14v14m7-19v24m7-15v6"
        />
      </>
    ),
  },
  {
    title: "Letting people interrupt",
    body: "A recording lets me finish my thought. A room full of people has other ideas. Training sales teams and customers taught me to welcome the interruption. The moment someone asks, “But what if…?” is usually when I find out what they actually need help with.",
    drawing: (
      <>
        <path fill="var(--card)" d="M12 14h70v42H44L26 70l3-14H12Z" />
        <path d="M25 28h41M25 39h23" />
        <path
          fill="var(--tint)"
          stroke="var(--blue)"
          d="M85 36a22 20 0 1 0 8 39l15 7-5-14a22 20 0 0 0-18-32Z"
        />
        <path
          stroke="var(--blue)"
          d="M79 51c0-9 15-9 13 0 0 4-7 4-7 9m0 6v.5"
        />
      </>
    ),
  },
  {
    title: "Taking a step back",
    body: "At Gainsight, I’ve been learning how to use AI in my own writing and helping other writers try it too. I can share a prompt that works for me. The interesting part comes when a writer spots what it missed and shows me a better way to ask.",
    drawing: (
      <>
        <path fill="var(--card)" d="M29 13h62v65H29z" />
        <path d="M40 29h38M40 41h21M40 53h14" />
        <path
          fill="var(--tint)"
          stroke="var(--blue)"
          d="m55 67 4-15 39-39 11 11-39 39Z M59 52l11 11m20-42 11 11M40 68h8"
        />
        <path d="M12 28h8M17 14l6 6m-6 23 6-6" />
      </>
    ),
  },
  {
    title: "Learning just enough Python",
    body: "I wanted to get our Help Center articles into Google Docs without spending my days copying and pasting. That seemed like a good reason to learn some Python. I like learning this way. I’ve got a very specific problem, and I’ll know by opening a Google Doc whether I’ve solved it.",
    drawing: (
      <>
        <rect x="13" y="11" width="94" height="66" rx="7" fill="var(--card)" />
        <path d="M13 27h94M23 19h1m7 0h1m7 0h1" />
        <path
          stroke="var(--blue)"
          d="m45 41-13 11 13 11m30-22 13 11-13 11M65 36 55 68"
        />
      </>
    ),
  },
  {
    title: "Changing my mind",
    body: "It’s surprisingly easy to get attached to a wireframe you drew yourself. When the budget for our Help Center redesign meant we had to scale back, I had to ask myself which parts I’d miss as a customer. That was a much shorter list.",
    drawing: (
      <>
        <path fill="var(--card)" d="M21 11h72v62H21Z" />
        <path d="M21 26h72M33 35v29M43 39h35m-35 9h22" />
        <path
          stroke="var(--blue)"
          fill="var(--tint)"
          d="m71 54 35 10-15 5-6 15Z"
        />
      </>
    ),
  },
  {
    title: "Leaving room in the draft",
    body: "Give me a sentence that’s hard to follow and my fingers are already on the keyboard. That’s a useful instinct for an editor. As a manager, I try to pause long enough to tell the writer where I got lost. I’m often glad I waited to see how they’d fix it.",
    drawing: (
      <>
        <path fill="var(--card)" d="M19 12h64v66H19Z" />
        <path d="M30 26h42M30 38h34M30 50h19m-19 12h15" />
        <path
          stroke="var(--blue)"
          fill="var(--tint)"
          d="M56 43h53v28H83L68 82l2-11H56Z"
        />
        <path stroke="var(--blue)" d="M70 57h1m11 0h1m11 0h1" />
      </>
    ),
  },
];

export default function Chapters() {
  return (
    <div className="story-chapters">
      {chapters.map(({ title, body, drawing }, i) => (
        <article key={title}>
          <svg
            viewBox="0 0 120 90"
            aria-hidden
            fill="none"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {drawing}
          </svg>
          <h2>
            <span>0{i + 1}</span>
            {title}
          </h2>
          <p>{body}</p>
        </article>
      ))}
    </div>
  );
}
