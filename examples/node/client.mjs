// OpenAI's own client, pointed at TikiAPI: only the address and the key are different.

import OpenAI from "openai";

if (!process.env.TIKIAPI_KEY) {
  console.error("Set TIKIAPI_KEY first. Create one at https://tikiapi.com/dashboard/keys (a tk_test_ key is free).");
  process.exit(1);
}

export const client = new OpenAI({
  baseURL: process.env.TIKIAPI_BASE ?? "https://api.tikiapi.com/v1",
  apiKey: process.env.TIKIAPI_KEY,
  timeout: 660_000, // a long answer may take up to 10 minutes
});

/** TikiAPI adds the price of the call to its usage, in US dollars. A test key is never charged. */
export const cost = (usage) => `$${usage?.cost ?? 0}`;
