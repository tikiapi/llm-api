<p align="center"><a href="https://tikiapi.com/models"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/banner-dark.webp"><img src="assets/banner-light.webp" alt="Claude, GPT, Gemini, Kimi, GLM and Grok API on TikiAPI: Claude, GPT, Gemini and more" width="100%"></picture></a></p>

<h1 align="center">Claude, GPT, Gemini, Kimi, GLM and Grok API</h1>

<p align="center"><b>One key for all of them: Claude Fable 5.2 at 50% below Anthropic's price, GPT-6 Astra at 50% below OpenAI's price, Gemini 4 Argon at 75% below Google's price.</b><br>Keep the OpenAI SDK, change the address and the key, and pick the model by its id. Working examples in Python and Node.js.</p>

<p align="center">
<a href="https://tikiapi.com/dashboard/keys"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/button-key-dark.webp"><img src="assets/button-key-light.webp" alt="Get an API key" width="188"></picture></a>
<a href="https://tikiapi.com/docs/chat"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/button-docs-dark.webp"><img src="assets/button-docs-light.webp" alt="Read the docs" width="188"></picture></a>
</p>

## Change two lines

```python
from openai import OpenAI

client = OpenAI(base_url="https://api.tikiapi.com/v1", api_key="tk_live_...")

answer = client.chat.completions.create(
    model="claude-opus-5.5",  # or any id from the table below
    messages=[{"role": "user", "content": "Explain recursion with a bar joke"}],
)
print(answer.choices[0].message.content, answer.usage.cost)
```

Everything else in your code stays as it is: messages, streaming, your own tools, `response_format`.

## Price

US dollars for 1M tokens, input / output.

| Model | Model id | 1M in / out | Maker's price | You save |
| --- | --- | --- | --- | --- |
| [Claude Fable 5.2](https://tikiapi.com/models/claude-fable-5-2) | `claude-fable-5.2` | **$4 / $20** | $8 / $40 | 50% |
| [Claude Opus 5.5](https://tikiapi.com/models/claude-opus-5-5) | `claude-opus-5.5` | **$2 / $10** | $4 / $20 | 50% |
| [Claude Sonnet 5.5](https://tikiapi.com/models/claude-sonnet-5-5) | `claude-sonnet-5.5` | **$1 / $5** | $2 / $10 | 50% |
| [Claude Haiku 5.5](https://tikiapi.com/models/claude-haiku-5-5) | `claude-haiku-5.5` | **$0.05 / $0.25** | $0.10 / $0.50 | 50% |
| [GPT-6 Astra](https://tikiapi.com/models/gpt-6-astra) | `gpt-6-astra` | **$5 / $25** | $10 / $50 | 50% |
| [GPT-6.2 Astra](https://tikiapi.com/models/gpt-6-2-astra) | `gpt-6.2-astra` | **$4 / $20** |  |  |
| [GPT-6.1 Sol](https://tikiapi.com/models/gpt-6-1-sol) | `gpt-6.1-sol` | **$1 / $5** | $2 / $10 | 50% |
| [GPT-6.2 Sol](https://tikiapi.com/models/gpt-6-2-sol) | `gpt-6.2-sol` | **$1 / $5** |  |  |
| [GPT-6.1 Terra](https://tikiapi.com/models/gpt-6-1-terra) | `gpt-6.1-terra` | **$0.50 / $2.50** |  |  |
| [GPT-6 Luna](https://tikiapi.com/models/gpt-6-luna) | `gpt-6-luna` | **$0.05 / $0.25** |  |  |
| [Gemini 4 Argon](https://tikiapi.com/models/gemini-4-argon) | `gemini-4-argon` | **$1 / $5** | $4 / $20 | 75% |
| [Gemini 4 Hydrogen](https://tikiapi.com/models/gemini-4-hydrogen) | `gemini-4-hydrogen` | **$0.75 / $3.75** |  |  |
| [Gemini 3.8 Flash](https://tikiapi.com/models/gemini-3-8-flash) | `gemini-3.8-flash` | **$0.40 / $2** | $0.75 / $3.75 | 47% |
| [Gemini 3.1 Flash-Lite](https://tikiapi.com/models/gemini-3-1-flash-lite) | `gemini-3.1-flash-lite` | **$0.125 / $0.75** |  |  |
| [Kimi K3.1 Pro](https://tikiapi.com/models/kimi-k3-1-pro) | `kimi-k3.1-pro` | **$1.65 / $8.25** | $2 / $10 | 18% |
| [Kimi K3](https://tikiapi.com/models/kimi-k3) | `kimi-k3` | **$1.50 / $7.50** |  |  |
| [GLM-5.3](https://tikiapi.com/models/glm-5-3) | `glm-5.3` | **$0.70 / $2.20** |  |  |
| [Grok 4.3](https://tikiapi.com/models/grok-4-3) | `grok-4.3` | **$0.625 / $1.25** |  |  |

Makers' prices are from their own price pages, linked on each model's page; checked Nov 14, 2026. An empty cell: no price to compare on the page yet.

No subscription, and the balance never expires. $5 unlocks every model.

## Quick start

**1. Get a key.** [Create an account](https://tikiapi.com/login) and [make a key](https://tikiapi.com/dashboard/keys). A test key (`tk_test_…`) is free and returns sample results, so you can build everything before you spend anything.

**2. Run an example.**

```bash
git clone https://github.com/tikiapi/llm-api
cd llm-api
export TIKIAPI_KEY=tk_live_...

# Python 3.9 or newer
pip install -r requirements.txt
python examples/python/chat.py

# or Node.js 20 or newer
npm install
node examples/node/chat.mjs
```

<details>
<summary><b>One request with plain cURL</b></summary>

```bash
curl https://api.tikiapi.com/v1/chat/completions \
  -H "Authorization: Bearer $TIKIAPI_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "claude-opus-5.5",
    "messages": [
      {
        "role": "user",
        "content": "Review this function and make it faster: def fib(n): return n if n < 2 else fib(n - 1) + fib(n - 2)"
      }
    ],
    "max_tokens": 1024
  }'
```

</details>

## Examples

| Example | Code | One run |
| --- | --- | --- |
| **Chat**<br>One question, one answer, and what it cost | [Python](examples/python/chat.py) · [Node.js](examples/node/chat.mjs) | Up to $0.0001 |
| **Streaming**<br>The answer word by word, the cost at the end | [Python](examples/python/stream.py) · [Node.js](examples/node/stream.mjs) | Up to $0.0002 |
| **Compare models**<br>The same question to several models, side by side with time and cost | [Python](examples/python/compare_models.py) · [Node.js](examples/node/compare_models.mjs) | The sum of the calls |

## Good to know

- **The cost is in every answer.** `usage.cost` is what the call cost, in US dollars. With `stream: true` it comes in the last chunk.
- **You pay for the tokens read and written.** Before the call the most it can cost is held (your messages plus `max_tokens`), and the rest goes back at once.
- **Settings a model doesn't take are left out**, not refused: the same request works with every model.
- **Long answers have time.** A call without streaming may take up to 10 minutes; while the model thinks, blank lines keep the connection open.
- **Exactly the maker's model.** Send the header `x-tikiapi-lines: clean` to use only lines that pass your call on unchanged. No such line right now: `503 no_clean_line`, and nothing is held.
- **Who spent what.** Put your customer's id in `user`: `GET /v1/usage` adds up what each one spent.

More in the [docs](https://tikiapi.com/docs/chat). Video, images and audio use the same key: see the pages at the end.

## Errors worth handling

Every error has the same shape: `{ "error": { "code", "message", "retryable", "request_id" } }`. Branch on `code`.

| Code | What to do |
| --- | --- |
| `insufficient_balance` | The balance doesn't cover the most this call can cost. Lower `max_tokens`, or top up at the `top_up_url` in the error |
| `rate_limited`, `too_many_concurrent_jobs` | Wait for the seconds in `Retry-After` |
| `invalid_parameter` | `path` names the field and `hint` says what is expected |
| `content_refused` | The model refused the request. Nothing is charged |
| `provider_busy` | Every line of the model is busy. Nothing is charged: send it again in a few seconds |
| `timeout` | No answer in 10 minutes. Nothing is charged: ask for a shorter answer, or stream it |

[All error codes](https://tikiapi.com/docs/errors)

## The same key works for

<p align="center">
<a href="https://github.com/tikiapi/seedance-2.6-api"><img src="assets/more/seedance-2.6-api.webp" alt="Seedance 2.6 API" width="132"></a>
<a href="https://github.com/tikiapi/wan-3.0-api"><img src="assets/more/wan-3.0-api.webp" alt="Wan 3.0 API" width="132"></a>
<a href="https://github.com/tikiapi/kling-4.5-api"><img src="assets/more/kling-4.5-api.webp" alt="Kling 4.5 API" width="132"></a>
<a href="https://github.com/tikiapi/nano-banana-3-api"><img src="assets/more/nano-banana-3-api.webp" alt="Nano Banana 3 API" width="132"></a>
<a href="https://github.com/tikiapi/gemini-omni-api"><img src="assets/more/gemini-omni-api.webp" alt="Gemini Omni 1.2 Flash API" width="132"></a>
<a href="https://github.com/tikiapi/magi-2-api"><img src="assets/more/magi-2-api.webp" alt="MAGI-2 API" width="132"></a>
<a href="https://github.com/tikiapi/happywan-api"><img src="assets/more/happywan-api.webp" alt="HappyWan API" width="132"></a>
<a href="https://github.com/tikiapi/muse-api"><img src="assets/more/muse-api.webp" alt="Muse Video 2 and Muse Image 2 API" width="132"></a>
<a href="https://github.com/tikiapi/gpt-image-api"><img src="assets/more/gpt-image-api.webp" alt="GPT Image 2.6 API" width="132"></a>
<a href="https://github.com/tikiapi/seedream-api"><img src="assets/more/seedream-api.webp" alt="Seedream 5.5 and 5.0 API" width="132"></a>
<a href="https://github.com/tikiapi/suno-api"><img src="assets/more/suno-api.webp" alt="Suno V6 API" width="132"></a>
<a href="https://github.com/tikiapi/audio-api"><img src="assets/more/audio-api.webp" alt="Fish Audio, ElevenLabs and Whisper API" width="132"></a>
</p>

[All models and prices](https://tikiapi.com/models) · [Docs](https://tikiapi.com/docs) · [Skills for AI agents](https://github.com/tikiapi/skills) · [Status](https://status.tikiapi.com) · [support@tikiapi.com](mailto:support@tikiapi.com)

<sub>The code is under the [MIT licence](LICENSE). The models belong to their makers, and so do their names. TikiAPI is an independent service, not affiliated with Anthropic, OpenAI, Google, Moonshot AI, Z.ai or xAI. The golden Tiki was drawn with Nano Banana 3 on TikiAPI.</sub>
