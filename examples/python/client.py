"""OpenAI's own client, pointed at TikiAPI: only the address and the key are different."""

import os
import sys

from openai import OpenAI

if not os.environ.get("TIKIAPI_KEY"):
    sys.exit("Set TIKIAPI_KEY first. Create one at https://tikiapi.com/dashboard/keys (a tk_test_ key is free).")

client = OpenAI(
    base_url=os.environ.get("TIKIAPI_BASE", "https://api.tikiapi.com/v1"),
    api_key=os.environ["TIKIAPI_KEY"],
    timeout=660,  # a long answer may take up to 10 minutes
)


def cost(usage):
    """TikiAPI adds the price of the call to its usage, in US dollars. A test key is never charged."""
    return f"${getattr(usage, 'cost', None) or 0}"
