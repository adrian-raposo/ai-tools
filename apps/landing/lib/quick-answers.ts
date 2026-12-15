import { learningExperience } from "@/content/learning";
import { builtProjects, keywords, profile } from "@/content/profile";

type Prompt = (typeof profile.prompts)[number]["items"][number];

const answers: Record<Prompt, string> = {
  "Has Adrian managed a team?":
    "Yes. Adrian has managed direct reports at Gainsight for 4+ years. He hires and mentors technical writers, plans work around releases and conducts annual performance reviews. Earlier, he recruited and informally managed writers at Justdial.",
  "What AI tools has he built?": `Adrian has built ${builtProjects.length} AI tools and automations. The first three are independent apps you can try online.\n\n${builtProjects.map((project, i) => i + 1 + ". " + project.name).join("\n")}`,
  "Is he open to relocating or remote work?": `Yes. Adrian is based in Bengaluru, India, and is open to both relocation and remote work. ${profile.availability}`,
  "How does Adrian approach documentation strategy?":
    "Adrian starts with what customers are trying to do. At Gainsight, he uses search terms, article ratings and feedback to decide what to update. For example, he reorganized the Knowledge Center Bot guide around user tasks so readers could find the steps relevant to their role.",
  "How does he lead writers?":
    "Adrian works alongside his team on the docs. He reviews drafts with writers, coaches them on structure and clarity, and builds an individual development plan with each writer. He also helps the team try new approaches, like using reusable prompts to draft from product requirements.",
  "How did Adrian approach content migration?":
    "Adrian used Python and CMS APIs to extract and back up Help Center articles, then automated transfers into structured Google Docs. He exported historical analytics and identified outdated and restricted content while preparing for a planned move to Document360.",
};

// A skill link and the same typed question must give the same answer.
// Use the label as a stable key so edits to question wording stay in sync.
export const skillAnswers: Record<(typeof keywords)[number]["label"], string> =
  {
    "Team leadership": answers["How does he lead writers?"],
    "People management":
      "Adrian works with each writer on an individual development plan and conducts annual performance reviews. Between reviews, he uses real drafts to coach writers on structure, clarity and editorial judgment.",
    "Documentation strategy":
      "Adrian looks at where customers get stuck and what the business wants to improve, such as onboarding or support demand. He uses search terms, article ratings and feedback to decide whether to improve a guide, change its structure or add guidance inside the product.",
    "Hiring & mentoring":
      "Adrian recruited and informally managed writers for JD Omni at Justdial. At Gainsight, he interviews candidates, assesses writing samples and hires and onboards writers who report directly to him. He mentors them through draft reviews, builds individual development plans and conducts annual performance appraisals.",
    "Content operations":
      "Adrian plans documentation work around product releases and publishes Gainsight PX updates each sprint. He also built a feedback workflow that captures Help Center comments in Google Sheets and routes them to Jira through Apps Script.",
    "Information architecture":
      "At Justdial, Adrian designed the structure of JD Omni’s documentation from scratch. At Gainsight, he maintains categories, metadata and reusable content so writers can update shared instructions in one place.",
    "Help Center management":
      "Adrian administers Gainsight’s Help Center, which serves 200K+ monthly users. He manages publishing in NICE CXone Expert and uses search terms, ratings and customer feedback to prioritize updates.",
    "Release notes":
      "Adrian writes release notes for Gainsight PX and turns key updates into in-app announcements. He also built an independent Release Notes Generator that turns raw product and engineering inputs into a structured first draft.",
    "Content migration": answers["How did Adrian approach content migration?"],
    "AI & automation":
      "Adrian built Ask My Docs to answer questions about uploaded documentation. At Gainsight, he used Python and CMS APIs to back up Help Center articles and built a workflow to route reader feedback to Jira.",
    "Prompt engineering":
      "Adrian developed reusable prompts, custom GPTs and Claude Skills to draft documentation from product requirements and check drafts for gaps and inconsistencies. He helped other writers try these workflows while keeping editorial decisions with the writer.",
    "LLM workflows":
      "Adrian built Ask My Docs, which retrieves relevant passages from uploaded documents and uses GPT-OSS 20B via Groq to answer questions. He also built tools for analyzing documentation complexity and drafting release notes, plus the assistant on this site.",
    "In-app guidance":
      "Adrian led onboarding and contextual guidance across five products using Gainsight PX and Whatfix. He worked with Product Operations and Marketing to decide which updates to highlight and to review, test and launch the announcements.",
    "Gainsight PX":
      "Adrian built in-app release announcements in Gainsight PX using HTML and CSS. Five products use the announcements. He also owns the PX documentation, including configuration instructions, feature guides and release notes.",
    Pendo:
      "Adrian has experience with Pendo as a digital adoption tool. His hands-on implementation examples are with Gainsight PX and Whatfix, where he worked on onboarding and contextual guidance.",
    Whatfix:
      "Adrian evaluated and introduced Whatfix alongside Gainsight PX at Gainsight. He used these platforms to guide customers through onboarding and help them discover features inside the product.",
    "Video production":
      `${learningExperience.videos} At Odessa, he scripted, recorded, narrated and edited tutorials such as Lease Rebook Workflow.`,
    "E-learning": `${learningExperience.courses} At Odessa, he paired product demonstrations with written guidance to explain asset finance and leasing workflows.`,
    LMS: `${learningExperience.courses} ${learningExperience.skilljar}`,
    "Content analytics":
      "Adrian uses traffic to see which guides readers visit, then looks at article ratings and comments to decide where revisions would help most. He also checks search terms for needs the current documentation misses.",
    "Search analysis":
      "Adrian reviews the words customers type into the Help Center and compares them with what the guides cover. That helps him identify questions the documentation doesn’t answer.",
    "Feedback automation":
      "Adrian built a JavaScript form for readers to leave feedback on Help Center articles. It records their comments in Google Sheets, and Apps Script routes them to Jira so the team can track follow-up work.",
    "Content audits":
      "Adrian considers how old an article is, how often people use it and whether it still applies to the product. He exported roughly seven to eight years of Help Center analytics and identified obsolete content while preparing for a migration.",
    SEO: "Adrian used AI-assisted workflows to add SEO metadata to 350+ Help Center articles. He also reviews internal search terms to understand what customers are trying to find.",
  };

function normalize(question: string) {
  return question
    .trim()
    .toLowerCase()
    .replace(/[?!.]+$/, "")
    .replace(/\s+/g, " ");
}

// Match only complete questions. Leave specific constraints and compound
// questions to the model, which can use the rest of the conversation.
const largerTeam =
  /^(?:(can|could) (?:he|adrian) (?:manage|lead|handle|run)|has (?:he|adrian) (?:(?:actually|ever|previously) )?(?:managed|led|handled|run)|did (?:he|adrian) (?:ever )?(?:manage|lead|handle|run)) (?:a )?(?:much |very )?(?:larg|large|larger|big|bigger|growing) (?:technical writing |documentation |writing )?teams?(?: of (?:technical )?writers)?(?: before)?$/;

const byQuestion = new Map(
  Object.entries(answers).map(([q, a]) => [normalize(q), a]),
);
for (const { prompt, label } of keywords) {
  byQuestion.set(normalize(prompt), skillAnswers[label]);
}

export function quickAnswer(question: string) {
  const key = normalize(question);
  if (
    /^(?:how many years|how long) (?:has|did) (?:he|adrian) (?:been )?(?:[a-z]+ on|creat[a-z]*|produc[a-z]*|make|making|made) (?:videos?|video production)$/.test(
      key,
    )
  ) {
    return learningExperience.videos;
  }
  if (
    /^(?:which|what) (?:lms|learning management systems?)(?: platforms?| tools?)? (?:has|did) (?:he|adrian) (?:use|used|work with|worked with)$/.test(
      key,
    )
  ) {
    return "Adrian has used Skilljar. He also created courses in Adobe Captivate and published them to an LMS. The platform for those courses isn’t specified.";
  }
  const match = largerTeam.exec(key);
  if (match) {
    const asksAboutReadiness = Boolean(match[1]);
    if (!asksAboutReadiness) {
      return "Adrian has led technical writers at Gainsight for 4+ years. He handles hiring, workload planning and performance reviews. The team’s size isn’t public, so I can’t confirm how large it was.";
    }
    return "Adrian has a strong foundation for leading a larger team. At Gainsight, he balances workloads around release deadlines and works with each writer on an individual development plan. Those habits help a growing team keep priorities clear while giving each writer regular coaching.";
  }
  return byQuestion.get(key);
}
