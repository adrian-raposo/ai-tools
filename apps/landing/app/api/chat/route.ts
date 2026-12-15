import { quickAnswer } from "@/lib/quick-answers";
import { NextRequest, NextResponse } from "next/server";
import { chatContext } from "@/lib/chat-context";
import { mentionsHeadcount } from "@/lib/context";

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json();

    if (!messages?.length) {
      return NextResponse.json(
        { error: "No messages provided" },
        { status: 400 },
      );
    }

    if (
      !Array.isArray(messages) ||
      messages.some(
        (m) =>
          !m ||
          !["user", "assistant"].includes(m.role) ||
          typeof m.content !== "string",
      )
    ) {
      return NextResponse.json({ error: "Invalid messages." }, { status: 400 });
    }
    const latest = messages.at(-1);
    if (
      latest.role !== "user" ||
      !latest.content.trim() ||
      latest.content.length > 1500
    ) {
      return NextResponse.json(
        { error: "Enter a question of up to 1,500 characters." },
        { status: 400 },
      );
    }
    const answer = quickAnswer(latest.content);
    if (answer) return NextResponse.json({ reply: answer });
    if (!process.env.GROQ_API_KEY)
      return NextResponse.json(
        { error: "AI chat is unavailable in this preview." },
        { status: 503 },
      );
    // Bound follow-up costs while retaining the most recent complete exchanges.
    const recent = [latest];
    let remaining = 2800 - latest.content.length;
    for (let i = messages.length - 3; i >= 0 && recent.length < 7; i -= 2) {
      remaining -= messages[i].content.length + messages[i + 1].content.length;
      if (remaining < 0) break;
      recent.unshift(messages[i], messages[i + 1]);
    }
    const context = chatContext(
      latest.content,
      recent.at(-3)?.content ?? "",
      recent.at(-2)?.content ?? "",
    );
    const response = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
        },
        body: JSON.stringify({
          model: "openai/gpt-oss-20b",
          messages: [{ role: "system", content: context }, ...recent],
          reasoning_effort: "low",
          temperature: 0.6,
          max_tokens: 300,
        }),
      },
    );

    if (!response.ok) {
      console.warn(
        "Chat provider status",
        response.status,
        "tokens remaining",
        response.headers.get("x-ratelimit-remaining-tokens"),
      );
      if (response.status === 429) {
        const wait = Math.ceil(Number(response.headers.get("retry-after")));
        const seconds = Number.isFinite(wait) && wait > 0 ? wait : 60;
        return NextResponse.json(
          {
            error:
              "Chat has reached its usage limit. Try again in about " +
              (seconds >= 120
                ? Math.ceil(seconds / 60) + " minutes"
                : seconds + " seconds") +
              ".",
          },
          { status: 429, headers: { "Retry-After": String(seconds) } },
        );
      }
      return NextResponse.json(
        {
          error: "The chat service couldn’t answer. Please try again shortly.",
        },
        { status: 502 },
      );
    }

    const data = await response.json();
    const reply = data.choices?.[0]?.message?.content;
    if (!reply?.trim())
      return NextResponse.json(
        { error: "No answer came back. Please try a shorter question." },
        { status: 502 },
      );
    // Keep the two LMS experiences separate if the model conflates them.
    if (
      /skilljar/i.test(reply) &&
      (/captivate|publish(?:ed|ing)?|upload(?:ed|ing)?/i.test(reply) ||
        /(?:manag|administer)(?:e|ed|es|ing)? (?:the )?skilljar(?: platform| LMS|[.,]|$)/i.test(
          reply,
        ))
    ) {
      return NextResponse.json({
        reply: quickAnswer(
          "What experience does Adrian have with learning management systems?",
        ),
      });
    }
    return NextResponse.json({
      reply: mentionsHeadcount(reply)
        ? "Adrian leads a team of technical writers at Gainsight. He mentors writers, reviews their work and develops growth plans."
        : reply,
    });
  } catch (err) {
    console.error("Chat API error:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
