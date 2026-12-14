---
title: "[Sample] CTF Writeup: Peeling Back Layers of Encoding"
date: 2026-12-02
description: "PLACEHOLDER POST. A beginner-level writeup showing how to format code, commands and explanations."
author: "TODO: Member Name"
tags: ["ctf", "writeup", "beginner"]
---

> **Placeholder content.** This shows what a CTF writeup looks like, including code blocks.
> Replace or delete this file (`src/content/blog/sample-ctf-writeup-base64.md`).

## The challenge

We were given a string and told the flag was "hiding in plain sight":

```text
Wm14aFozdGxibU52WkdsdVoxOXBjMjUwWDJWdVkzSjVjSFJwYjI1OQ==
```

## Spotting the encoding

The `==` at the end is a strong hint that this is **Base64**, an encoding (not encryption!) that
turns bytes into letters, digits, `+` and `/`.

## Solving it

Decoding once gives more Base64, so we decode until it stops changing:

```python
import base64

data = b"Wm14aFozdGxibU52WkdsdVoxOXBjMjUwWDJWdVkzSjVjSFJwYjI1OQ=="
while True:
    try:
        data = base64.b64decode(data, validate=True)
    except ValueError:
        break
    print(data)
```

Or in a terminal:

```bash
echo 'Wm14aFozdGxibU52WkdsdVoxOXBjMjUwWDJWdVkzSjVjSFJwYjI1OQ==' | base64 -d | base64 -d
```

## Takeaway

Encoding is not encryption. Anyone can reverse it without a key, so never use it to "hide"
passwords or secrets.
