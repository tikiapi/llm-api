"""Compare models: the same question to several models, side by side with time and cost."""

import time
from concurrent.futures import ThreadPoolExecutor

from openai import APIError

from client import client, cost

MODELS = ["claude-sonnet-5.5", "gpt-6.2-sol", "gemini-4-argon"]
QUESTION = "A bat and a ball cost $1.10 together. The bat costs $1 more than the ball. What does the ball cost, and why do people get it wrong?"


def ask(model):
    started = time.monotonic()
    try:
        answer = client.chat.completions.create(model=model, messages=[{"role": "user", "content": QUESTION}], max_tokens=1024)
    except APIError as error:
        return f"## {model}\nNo answer: {error.message}"
    return f"## {model} ({time.monotonic() - started:.1f} s, {cost(answer.usage)})\n{answer.choices[0].message.content}"


with ThreadPoolExecutor() as pool:
    for text in pool.map(ask, MODELS):
        print(text, end="\n\n")
