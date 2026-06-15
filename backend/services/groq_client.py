import os
from dotenv import load_dotenv
from groq import Groq
import json
from urllib.parse import quote_plus

load_dotenv()

GROQ_API_KEY = os.getenv("GROQ_API_KEY")
client = Groq(api_key=GROQ_API_KEY)
# Using Llama 3.3 70B as specified in tech.md
MODEL = "llama-3.3-70b-versatile"


def _fallback_url(title: str, rtype: str) -> str:
    """
    Build a guaranteed-valid, clickable URL for a resource.

    LLMs frequently hallucinate broken direct links, so when the model does not
    supply a usable URL we point the user at a search instead — always valid.
    """
    query = quote_plus(title)
    if rtype == "video":
        return f"https://www.youtube.com/results?search_query={query}"
    if rtype == "docs":
        return f"https://www.google.com/search?q={query}+documentation"
    return f"https://www.google.com/search?q={query}"


def _normalize_type(raw: str) -> str:
    raw = (raw or "").strip().lower()
    if "video" in raw or "youtube" in raw:
        return "video"
    if "doc" in raw:
        return "docs"
    if "article" in raw or "blog" in raw:
        return "article"
    return "article"


def _normalize_resources(raw_resources) -> list:
    """
    Coerce whatever the model returns into a clean list of
    {title, url, type} objects so the frontend can always render links.
    Handles strings, dicts with varying keys, and missing URLs.
    """
    normalized = []
    if not isinstance(raw_resources, list):
        return normalized

    for item in raw_resources:
        if isinstance(item, str):
            title, rtype, url = item, "article", None
        elif isinstance(item, dict):
            title = (
                item.get("title")
                or item.get("name")
                or item.get("resource")
                or item.get("topic")
                or ""
            )
            rtype = _normalize_type(item.get("type") or item.get("category") or "")
            url = item.get("url") or item.get("link") or item.get("href")
        else:
            continue

        title = str(title).strip()
        if not title:
            continue

        rtype = _normalize_type(rtype) if isinstance(rtype, str) else "article"
        url = url.strip() if isinstance(url, str) and url.strip() else None
        if not url or not url.startswith(("http://", "https://")):
            url = _fallback_url(title, rtype)

        normalized.append({"title": title, "url": url, "type": rtype})

    return normalized


def generate_roadmap(goal: str, current_level: str, time_commitment: str) -> dict:
    """
    Generates a personalized learning roadmap using Groq's LPU.
    """
    prompt = f"""
    Create a step-by-step learning roadmap for a software developer aiming to achieve this goal: '{goal}'.
    The user's current skill level is: '{current_level}'.
    They can commit this much time: '{time_commitment}'.

    Structure the roadmap into logical milestones. Return ONLY valid JSON, an object
    with a single key "milestones" containing an array. Each milestone object MUST have:
      - "title": a short, clear string.
      - "description": one or two sentences.
      - "resources": an array of 2-4 resource objects. Each resource object MUST have
        exactly these keys:
          - "title": the name of the video, article, or documentation page.
          - "type": one of "video", "article", or "docs".
          - "url": a real, working URL when you are confident it is correct
                   (e.g. official documentation like https://react.dev, or a well-known
                   YouTube channel). If you are not certain a link is valid, set "url" to null
                   and a search link will be generated automatically. Never invent fake URLs.

    Example of one milestone:
    {{
      "title": "Master JavaScript Fundamentals",
      "description": "Build a strong base in modern JavaScript before frameworks.",
      "resources": [
        {{"title": "JavaScript.info - The Modern JavaScript Tutorial", "type": "docs", "url": "https://javascript.info"}},
        {{"title": "JavaScript Full Course for Beginners", "type": "video", "url": null}}
      ]
    }}
    """

    chat_completion = client.chat.completions.create(
        messages=[
            {
                "role": "system",
                "content": "You are an expert technical career coach. Output valid JSON only. "
                "Always include a non-empty 'resources' array for every milestone.",
            },
            {
                "role": "user",
                "content": prompt,
            },
        ],
        model=MODEL,
        response_format={"type": "json_object"},
    )

    response_content = chat_completion.choices[0].message.content
    data = json.loads(response_content)

    # Guarantee a clean, link-rich shape regardless of how the model responded.
    milestones = data.get("milestones", [])
    for milestone in milestones:
        milestone["resources"] = _normalize_resources(milestone.get("resources", []))

    return {"milestones": milestones}
