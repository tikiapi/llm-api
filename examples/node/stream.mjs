// Streaming: the answer word by word, the cost at the end.

import { client, cost } from "./client.mjs";

const stream = await client.chat.completions.create({
  model: "claude-haiku-5.5",
  messages: [{ role: "user", content: "Tell a bedtime story about a lighthouse that was afraid of the dark." }],
  max_tokens: 1024,
  stream: true,
});

let usage;
for await (const chunk of stream) {
  process.stdout.write(chunk.choices[0]?.delta?.content ?? "");
  usage = chunk.usage ?? usage;
}

console.log(`\n\n${cost(usage)}`);
