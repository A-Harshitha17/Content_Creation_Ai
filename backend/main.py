from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional
import openai
import os
from datetime import datetime
from pathlib import Path
from dotenv import load_dotenv

# Always load .env from this file's folder (not the shell cwd), so uvicorn works from any directory.
_BACKEND_ROOT = Path(__file__).resolve().parent
load_dotenv(_BACKEND_ROOT / ".env", override=True)

app = FastAPI(title="AI Content Creation API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origin_regex=r"https?://(localhost|127\.0\.0\.1)(:\d+)?$",
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


def _normalize_api_key(raw: str) -> str:
    k = (raw or "").strip()
    if k.startswith("\ufeff"):
        k = k[1:]
    if (k.startswith('"') and k.endswith('"')) or (k.startswith("'") and k.endswith("'")):
        k = k[1:-1].strip()
    return k


def _openai_key_from_env() -> str:
    k = _normalize_api_key(os.getenv("OPENAI_API_KEY", ""))
    if not k or k in ("your-openai-api-key-here", "sk-your-key-here"):
        return ""
    # Real keys are sk-... or sk-proj-... (length varies)
    if not k.startswith("sk-"):
        return ""
    return k


def openai_configured() -> bool:
    return len(_openai_key_from_env()) >= 20


# OpenAI SDK (legacy module layout on 1.x)
openai.api_key = _openai_key_from_env() or None

# Local Ollama Client for text generation
ollama_client = openai.OpenAI(
    base_url="http://localhost:11434/v1",
    api_key="ollama"
)

# ─── Request Models ────────────────────────────────────────────────────────────

class BlogRequest(BaseModel):
    topic: str
    tone: Optional[str] = "professional"
    length: Optional[str] = "medium"  # short, medium, long
    keywords: Optional[str] = ""

class SocialMediaRequest(BaseModel):
    topic: str
    platform: str  # instagram, twitter, linkedin, facebook
    tone: Optional[str] = "engaging"
    hashtags: Optional[bool] = True

class ProductRequest(BaseModel):
    product_name: str
    features: str
    target_audience: Optional[str] = "general"
    tone: Optional[str] = "persuasive"

class ImageRequest(BaseModel):
    prompt: str
    style: Optional[str] = "realistic"
    size: Optional[str] = "1024x1024"

# ─── Helper: Call OpenAI Chat ──────────────────────────────────────────────────

def call_openai(system_prompt: str, user_prompt: str, max_tokens: int = 1000) -> str:
    try:
        response = ollama_client.chat.completions.create(
            model="tinyllama",
            messages=[
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": user_prompt}
            ],
            max_tokens=max_tokens,
            temperature=0.7
        )
        return response.choices[0].message.content
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Ollama API error: {str(e)}")

# ─── Routes ───────────────────────────────────────────────────────────────────

@app.get("/")
def root():
    return {"message": "AI Content Creation API is running!", "version": "1.0.0"}

@app.get("/health")
def health():
    return {
        "status": "healthy",
        "timestamp": datetime.now().isoformat(),
        "openai_configured": openai_configured(),
    }

# 1. Blog Post Generation
@app.post("/api/generate/blog")
def generate_blog(req: BlogRequest):
    length_map = {"short": "300-400 words", "medium": "600-800 words", "long": "1200-1500 words"}
    word_count = length_map.get(req.length, "600-800 words")

    system_prompt = f"""You are an expert blog writer. Write engaging, SEO-friendly blog posts.
    Always structure with: Title, Introduction, Main Sections with subheadings, Conclusion.
    Tone: {req.tone}. Target length: {word_count}."""

    user_prompt = f"""Write a complete blog post about: {req.topic}
    Keywords to include: {req.keywords if req.keywords else 'none specified'}
    Format with clear headings using ## for H2 and ### for H3."""

    content = call_openai(system_prompt, user_prompt, max_tokens=1500)
    return {
        "type": "blog",
        "content": content,
        "topic": req.topic,
        "tone": req.tone,
        "word_count_target": word_count,
        "generated_at": datetime.now().isoformat()
    }

# 2. Social Media Captions
@app.post("/api/generate/social")
def generate_social(req: SocialMediaRequest):
    platform_rules = {
        "twitter": "Max 280 characters. Punchy and concise.",
        "instagram": "Engaging caption up to 2200 chars. Storytelling style.",
        "linkedin": "Professional and insightful. 150-300 words.",
        "facebook": "Conversational, 40-80 words optimal."
    }
    rules = platform_rules.get(req.platform.lower(), "Engaging and clear.")

    system_prompt = f"""You are a social media expert. Create viral, engaging content.
    Platform: {req.platform}. Rules: {rules}. Tone: {req.tone}."""

    hashtag_note = "Include 5-10 relevant hashtags at the end." if req.hashtags else "No hashtags."
    user_prompt = f"""Create a {req.platform} post about: {req.topic}
    {hashtag_note}
    Make it engaging and platform-appropriate."""

    content = call_openai(system_prompt, user_prompt, max_tokens=500)
    return {
        "type": "social_media",
        "platform": req.platform,
        "content": content,
        "topic": req.topic,
        "generated_at": datetime.now().isoformat()
    }

# 3. Product Description
@app.post("/api/generate/product")
def generate_product(req: ProductRequest):
    system_prompt = f"""You are a world-class copywriter specializing in product descriptions.
    Create compelling, conversion-focused descriptions. Tone: {req.tone}.
    Target audience: {req.target_audience}."""

    user_prompt = f"""Write a product description for: {req.product_name}
    Key features: {req.features}
    Include: Hook, Key Benefits (bullet points), Call to Action.
    Make it persuasive and highlight value."""

    content = call_openai(system_prompt, user_prompt, max_tokens=800)
    return {
        "type": "product_description",
        "product": req.product_name,
        "content": content,
        "target_audience": req.target_audience,
        "generated_at": datetime.now().isoformat()
    }

# 4. Image Generation (DALL-E)
@app.post("/api/generate/image")
def generate_image(req: ImageRequest):
    style_map = {
        "realistic": "photorealistic, high detail, professional photography",
        "artistic": "digital art, painterly, artistic style",
        "minimalist": "minimalist, clean lines, simple composition",
        "cinematic": "cinematic, dramatic lighting, movie still"
    }
    style_desc = style_map.get(req.style, req.style)
    enhanced_prompt = f"{req.prompt}, {style_desc}, high quality, detailed"

    if not openai_configured():
        raise HTTPException(
            status_code=503,
            detail="OpenAI API key missing. Set OPENAI_API_KEY in backend/.env and restart uvicorn.",
        )

    try:
        response = openai.images.generate(
            model="dall-e-3",
            prompt=enhanced_prompt,
            size=req.size,
            quality="standard",
            n=1
        )
        image_url = response.data[0].url
        return {
            "type": "image",
            "url": image_url,
            "prompt": req.prompt,
            "enhanced_prompt": enhanced_prompt,
            "style": req.style,
            "size": req.size,
            "generated_at": datetime.now().isoformat()
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Image generation error: {str(e)}")

# 5. Content Ideas Generator
@app.post("/api/generate/ideas")
def generate_ideas(req: dict):
    topic = req.get("topic", "")
    content_type = req.get("content_type", "blog")

    system_prompt = "You are a creative content strategist. Generate fresh, trending content ideas."
    user_prompt = f"""Generate 10 unique {content_type} content ideas about: {topic}
    Format as a numbered list. Each idea should have a catchy title and one-line description."""

    content = call_openai(system_prompt, user_prompt, max_tokens=800)
    return {
        "type": "ideas",
        "topic": topic,
        "content_type": content_type,
        "ideas": content,
        "generated_at": datetime.now().isoformat()
    }
