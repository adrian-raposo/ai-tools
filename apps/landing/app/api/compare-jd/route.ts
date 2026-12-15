import { withoutTeamSize, mentionsHeadcount } from "@/lib/context";
import { comparisonPrompt, parseComparison } from "@/lib/comparison";

const requests = new Map<string, { until: number; count: number }>();
function allowed(req: Request) {
  const ip =
    req.headers.get("x-vercel-forwarded-for")?.split(",")[0] ||
    req.headers.get("x-real-ip") ||
    "local";
  const now = Date.now();
  for (const [key, bucket] of requests)
    if (bucket.until <= now) requests.delete(key);
  const bucket = requests.get(ip) ?? { until: now + 60000, count: 0 };
  requests.set(ip, bucket);
  return ++bucket.count <= 5;
}
const fail = (error: string, status: number) =>
  Response.json({ error }, { status });

export async function POST(req: Request) {
  if (!allowed(req))
    return fail("Please wait a minute before comparing again.", 429);
  if (Number(req.headers.get("content-length")) > 80000)
    return fail("Description too long.", 413);
  const body = await req.json().catch(() => null);
  const jd = body?.jd;
  if (typeof jd !== "string" || !jd.trim() || jd.length > 12000)
    return fail("Enter a job description of up to 12,000 characters.", 400);
  if (!process.env.GROQ_API_KEY)
    return fail("AI comparison is unavailable in this preview.", 503);
  const description = withoutTeamSize(jd.trim()).replace(/[ \t]+/g, " ");
  try {
    const response = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        cache: "no-store",
        signal: AbortSignal.timeout(35000),
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + process.env.GROQ_API_KEY,
        },
        body: JSON.stringify({
          model: "openai/gpt-oss-20b",
          temperature: 0.1,
          reasoning_effort: "low",
          max_tokens: 1800,
          response_format: {
            type: "json_schema",
            json_schema: {
              name: "comparison",
              strict: true,
              schema: {
                type: "object",
                additionalProperties: false,
                required: ["fit", "managesWriters", "strengths", "learning"],
                properties: {
                  fit: {
                    type: "string",
                    enum: ["strong", "partial", "limited", "unclear"],
                  },
                  managesWriters: { type: "boolean" },
                  strengths: { type: "array", items: { type: "string" } },
                  learning: { type: "array", items: { type: "string" } },
                },
              },
            },
          },
          messages: [
            { role: "system", content: comparisonPrompt(description) },
            {
              role: "user",
              content: JSON.stringify({
                jobDescription: description,
              }),
            },
          ],
        }),
      },
    );
    if (response.status === 429) {
      const wait = Number(response.headers.get("retry-after"));
      const seconds = Number.isFinite(wait) && wait > 0 ? Math.ceil(wait) : 60;
      return Response.json(
        {
          error: `The AI usage limit was reached. Try again in about ${seconds} seconds.`,
        },
        { status: 429, headers: { "Retry-After": String(seconds) } },
      );
    }
    if (response.status === 413)
      return fail(
        "This description is too long for the AI service. Try just the requirements and responsibilities.",
        413,
      );
    if (!response.ok) {
      console.warn("JD comparison provider status", response.status);
      return fail(
        "The AI service couldn’t complete the comparison. Please try again shortly.",
        502,
      );
    }
    const choice = (await response.json()).choices?.[0];
    if (choice?.finish_reason === "length")
      return fail(
        "The comparison was cut short. Try just the requirements and responsibilities.",
        502,
      );
    const result = parseComparison(choice?.message?.content, description);
    if (mentionsHeadcount(JSON.stringify(result))) throw Error();
    return Response.json(result, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    if (error instanceof Error && error.name === "TimeoutError")
      return fail("The comparison timed out. Please try again.", 504);
    return fail(
      "Couldn’t verify the response. Try pasting just the role’s responsibilities and requirements.",
      502,
    );
  }
}
