// Chat: one question, one answer, and what it cost.

import { client, cost } from "./client.mjs";

const answer = await client.chat.completions.create({
  model: "claude-haiku-5.5", // any id from https://api.tikiapi.com/v1/models with "kind": "text"
  messages: [
    { role: "system", content: "Answer in plain words, in three short paragraphs at most." },
    { role: "user", content: "Why is the sky blue at noon and red at sunset?" },
  ],
  max_tokens: 1024,
});

console.log(answer.choices[0].message.content);
console.log(`\n${answer.usage.prompt_tokens} tokens in, ${answer.usage.completion_tokens} out, ${cost(answer.usage)}`);
