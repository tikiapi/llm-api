// Compare models: the same question to several models, side by side with time and cost.

import { client, cost } from "./client.mjs";

const MODELS = ["claude-sonnet-5.5", "gpt-6.2-sol", "gemini-4-argon"];
const QUESTION = "A bat and a ball cost $1.10 together. The bat costs $1 more than the ball. What does the ball cost, and why do people get it wrong?";

async function ask(model) {
  const started = performance.now();
  try {
    const answer = await client.chat.completions.create({ model, messages: [{ role: "user", content: QUESTION }], max_tokens: 1024 });
    return `## ${model} (${((performance.now() - started) / 1000).toFixed(1)} s, ${cost(answer.usage)})\n${answer.choices[0].message.content}`;
  } catch (error) {
    return `## ${model}\nNo answer: ${error.message}`;
  }
}

for (const text of await Promise.all(MODELS.map(ask))) console.log(`${text}\n`);
