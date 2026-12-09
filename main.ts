// The First $1,000 Playbook — entry program.
//
// Writes one short plan (at most 900 characters) for making $1,000 in
// the first week with an AI agent: what the agent does, who pays, what
// it costs to start, and how the money lands inside seven days.
// The demo comes first: owners reply to work they can already see.

import * as fs from "node:fs";
import * as path from "node:path";

interface PlaybookSpec {
  readonly sentences: readonly string[];
  readonly maxChars: number;
  readonly requiredMarkers: readonly string[];
  readonly outputPath: string;
}

const spec: PlaybookSpec = {
  sentences: [
    "Day 1, today: pick one trade in one city, say plumbers in Austin.",
    "Your agent pulls 300 from Google Maps with 4.5+ stars and no website, builds a free one-page demo for the top 30 (services, reviews, tap-to-call, booking), and drafts each owner a 3-line email with their demo: 'Built this for you; $275 flat to put it live on your domain within 48 hours.'",
    "Send 100 a day for 3 days; the agent handles follow-ups and books calls, you take the 15-minute calls and close.",
    "Expect most to ignore you: about 15 replies, 8 calls, 4 closes, and 4 x $275 = $1,100.",
    "Take 50% upfront through a Stripe payment link, launch on free-tier hosting, collect the rest on delivery, so the money lands in your bank that week, minus ~$32 in Stripe fees.",
    "Startup cost is $0 beyond the agent you already have.",
    "If only 2 close, drop to $199 and send the next 300; volume is the agent's job, closing is yours.",
  ],
  maxChars: 900,
  requiredMarkers: ["$275", "Stripe", "$0", "Day 1"],
  outputPath: "/output/entry.txt",
};

function assembleText(plan: PlaybookSpec): string {
  return plan.sentences.join(" ");
}

function validate(text: string, plan: PlaybookSpec): string[] {
  const problems: string[] = [];
  if (text.trim().length === 0) {
    problems.push("entry text is empty");
  }
  if (text.length > plan.maxChars) {
    problems.push(
      `entry is ${text.length} characters, over the ${plan.maxChars} limit`,
    );
  }
  for (const marker of plan.requiredMarkers) {
    if (!text.includes(marker)) {
      problems.push(`entry is missing required marker: ${marker}`);
    }
  }
  return problems;
}

function emitEntry(plan: PlaybookSpec): void {
  const text = assembleText(plan);
  const problems = validate(text, plan);
  if (problems.length > 0) {
    throw new Error(`invalid entry: ${problems.join("; ")}`);
  }
  fs.mkdirSync(path.dirname(plan.outputPath), { recursive: true });
  fs.writeFileSync(plan.outputPath, text, "utf8");
  console.log(`wrote ${text.length} characters to ${plan.outputPath}`);
}

emitEntry(spec);
