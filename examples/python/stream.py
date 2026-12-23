"""Streaming: the answer word by word, the cost at the end."""

from client import client, cost

stream = client.chat.completions.create(
    model="claude-haiku-5.5",
    messages=[{"role": "user", "content": "Tell a bedtime story about a lighthouse that was afraid of the dark."}],
    max_tokens=1024,
    stream=True,
)

usage = None
for chunk in stream:
    if chunk.choices and chunk.choices[0].delta.content:
        print(chunk.choices[0].delta.content, end="", flush=True)
    usage = chunk.usage or usage

print(f"\n\n{cost(usage)}")
