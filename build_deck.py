"""Generates ForgeAi client demo deck (~4 min, 8 slides)."""

from pptx import Presentation
from pptx.util import Inches, Pt, Emu
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN
from pptx.util import Inches, Pt
import copy

# ── Brand colours ──────────────────────────────────────────────────────────────
BLUE        = RGBColor(0x00, 0x52, 0xFF)   # primary-container  #0052ff
DARK_BLUE   = RGBColor(0x00, 0x3E, 0xC7)   # primary            #003ec7
WHITE       = RGBColor(0xFF, 0xFF, 0xFF)
OFF_WHITE   = RGBColor(0xF1, 0xF4, 0xF6)   # surface-container-low
SLATE       = RGBColor(0x18, 0x1C, 0x1E)   # on-surface
GREY        = RGBColor(0x5D, 0x5E, 0x61)   # secondary
GREEN       = RGBColor(0x00, 0x76, 0x2E)   # tertiary-container
LIGHT_BLUE  = RGBColor(0xDF, 0xE3, 0xFF)   # on-primary-container
ACCENT_RED  = RGBColor(0xBA, 0x1A, 0x1A)

W = Inches(13.33)
H = Inches(7.5)

prs = Presentation()
prs.slide_width  = W
prs.slide_height = H

BLANK = prs.slide_layouts[6]   # truly blank layout


# ── helpers ────────────────────────────────────────────────────────────────────

def add_rect(slide, l, t, w, h, fill_rgb, alpha=None):
    shape = slide.shapes.add_shape(1, l, t, w, h)   # MSO_SHAPE_TYPE.RECTANGLE = 1
    shape.line.fill.background()
    shape.line.width = 0
    fill = shape.fill
    fill.solid()
    fill.fore_color.rgb = fill_rgb
    return shape


def add_text_box(slide, text, l, t, w, h,
                 font_size=24, bold=False, color=WHITE,
                 align=PP_ALIGN.LEFT, wrap=True, italic=False):
    txBox = slide.shapes.add_textbox(l, t, w, h)
    tf = txBox.text_frame
    tf.word_wrap = wrap
    p = tf.paragraphs[0]
    p.alignment = align
    run = p.add_run()
    run.text = text
    run.font.size = Pt(font_size)
    run.font.bold = bold
    run.font.italic = italic
    run.font.color.rgb = color
    return txBox


def add_bullet_box(slide, items, l, t, w, h,
                   font_size=20, color=SLATE, bullet_color=BLUE,
                   bold_first=False, line_spacing=1.3):
    txBox = slide.shapes.add_textbox(l, t, w, h)
    tf = txBox.text_frame
    tf.word_wrap = True
    first = True
    for item in items:
        if first:
            p = tf.paragraphs[0]
            first = False
        else:
            p = tf.add_paragraph()
        p.space_before = Pt(4)
        run = p.add_run()
        run.text = item
        run.font.size = Pt(font_size)
        run.font.color.rgb = color
        run.font.bold = bold_first and (item == items[0])
    return txBox


def accent_bar(slide, color=BLUE, height=Inches(0.06)):
    add_rect(slide, 0, 0, W, height, color)


def slide_number(slide, n, total=8):
    add_text_box(slide, f"{n} / {total}",
                 W - Inches(1.2), H - Inches(0.5), Inches(1.0), Inches(0.4),
                 font_size=11, color=GREY, align=PP_ALIGN.RIGHT)


# ══════════════════════════════════════════════════════════════════════════════
# SLIDE 1 — Title
# ══════════════════════════════════════════════════════════════════════════════
s = prs.slides.add_slide(BLANK)

# full-bleed gradient-style bg: dark left panel + light right
add_rect(s, 0, 0, Inches(6.2), H, DARK_BLUE)
add_rect(s, Inches(6.2), 0, W - Inches(6.2), H, OFF_WHITE)

# decorative circle
add_rect(s, Inches(4.6), Inches(1.8), Inches(3.4), Inches(3.4), BLUE)

accent_bar(s, LIGHT_BLUE, Inches(0.04))

add_text_box(s, "FORGEAI", Inches(0.6), Inches(1.8), Inches(5.2), Inches(1.2),
             font_size=72, bold=True, color=WHITE, italic=True)

add_text_box(s, "Smart AI Fitness Coach", Inches(0.6), Inches(3.05), Inches(5.4), Inches(0.7),
             font_size=28, bold=False, color=LIGHT_BLUE)

add_text_box(s, "Client Demo  ·  2025", Inches(0.6), Inches(3.8), Inches(5.4), Inches(0.5),
             font_size=16, color=RGBColor(0xB7, 0xC4, 0xFF))

# right-panel tagline
add_text_box(s, "Train smarter.\nNot harder.", Inches(6.6), Inches(2.6), Inches(6.0), Inches(1.6),
             font_size=38, bold=True, color=DARK_BLUE, align=PP_ALIGN.CENTER)

add_text_box(s, "Powered by OpenAI · Anthropic · Google Gemini",
             Inches(6.6), Inches(4.4), Inches(6.0), Inches(0.5),
             font_size=14, color=GREY, align=PP_ALIGN.CENTER)

slide_number(s, 1)


# ══════════════════════════════════════════════════════════════════════════════
# SLIDE 2 — Target User
# ══════════════════════════════════════════════════════════════════════════════
s = prs.slides.add_slide(BLANK)
add_rect(s, 0, 0, W, H, OFF_WHITE)
accent_bar(s, BLUE)

add_text_box(s, "Who Is ForgeAi For?", Inches(0.7), Inches(0.4), Inches(10), Inches(0.75),
             font_size=36, bold=True, color=DARK_BLUE)

# Big quote card
add_rect(s, Inches(0.7), Inches(1.3), Inches(11.9), Inches(1.8), DARK_BLUE)
add_text_box(s, "\" The health-conscious individual aged 18–40 who trains consistently "
                "but lacks access to a personal coach — and wants AI-driven, personalised "
                "guidance available 24 / 7. \"",
             Inches(1.0), Inches(1.45), Inches(11.3), Inches(1.6),
             font_size=22, bold=False, color=WHITE, align=PP_ALIGN.CENTER, italic=True)

# Three persona cards
card_w = Inches(3.6)
card_h = Inches(2.8)
cards = [
    ("🏃 The Self-Coached Athlete",
     ["Trains 4-6× per week", "Follows generic YouTube plans", "Wants periodised programming", "No budget for a PT"]),
    ("🥗 The Nutrition-Seeker",
     ["Tracks macros manually", "Confused by conflicting advice", "Needs a trusted, consistent voice", "Wants meal timing guidance"]),
    ("📈 The Progress Tracker",
     ["Obsesses over data & PRs", "Wants trend analysis", "Competes on leaderboards", "Motivated by streaks & badges"]),
]
for i, (title, bullets) in enumerate(cards):
    x = Inches(0.55) + i * (card_w + Inches(0.2))
    add_rect(s, x, Inches(3.3), card_w, card_h, WHITE)
    add_text_box(s, title, x + Inches(0.2), Inches(3.4), card_w - Inches(0.4), Inches(0.55),
                 font_size=15, bold=True, color=DARK_BLUE)
    add_bullet_box(s, bullets, x + Inches(0.2), Inches(3.95), card_w - Inches(0.4), Inches(1.8),
                   font_size=13, color=SLATE)

slide_number(s, 2)


# ══════════════════════════════════════════════════════════════════════════════
# SLIDE 3 — How It Works (product overview)
# ══════════════════════════════════════════════════════════════════════════════
s = prs.slides.add_slide(BLANK)
add_rect(s, 0, 0, W, H, WHITE)
accent_bar(s, BLUE)

add_text_box(s, "How ForgeAi Works", Inches(0.7), Inches(0.4), Inches(10), Inches(0.75),
             font_size=36, bold=True, color=DARK_BLUE)

add_text_box(s, "Your key. Your data. Your coach.",
             Inches(0.7), Inches(1.05), Inches(10), Inches(0.4),
             font_size=18, color=GREY, italic=True)

# flow arrows
flow = [
    (DARK_BLUE, "1. Onboarding", "User pastes their own LLM API key\n(OpenAI / Anthropic / Gemini)"),
    (BLUE,      "2. Chat",       "User types a fitness question in\nthe ForgeAi chat interface"),
    (GREEN,     "3. Backend",    "FastAPI proxies the request with\nsystem prompt + guardrail appended"),
    (RGBColor(0x1A,0x73,0xE8), "4. Response", "LLM returns an answer; guardrail\ndisclaimer always included"),
]
box_w = Inches(2.9)
box_h = Inches(2.5)
for i, (col, title, desc) in enumerate(flow):
    x = Inches(0.4) + i * (box_w + Inches(0.38))
    add_rect(s, x, Inches(1.7), box_w, box_h, col)
    add_text_box(s, title, x + Inches(0.15), Inches(1.85), box_w - Inches(0.3), Inches(0.55),
                 font_size=18, bold=True, color=WHITE)
    add_text_box(s, desc, x + Inches(0.15), Inches(2.45), box_w - Inches(0.3), Inches(1.5),
                 font_size=13, color=WHITE)
    if i < 3:
        add_text_box(s, "→", x + box_w + Inches(0.05), Inches(2.6), Inches(0.3), Inches(0.5),
                     font_size=30, bold=True, color=BLUE)

add_text_box(s, "Key points",
             Inches(0.7), Inches(4.45), Inches(4), Inches(0.4),
             font_size=15, bold=True, color=DARK_BLUE)
add_bullet_box(s,
    ["• API keys never stored server-side — live in the browser's localStorage only",
     "• Supports three LLM providers; model switchable from Settings",
     "• Mobile-first responsive UI with real-time typing indicator"],
    Inches(0.7), Inches(4.85), Inches(11.9), Inches(1.8),
    font_size=15, color=SLATE)

slide_number(s, 3)


# ══════════════════════════════════════════════════════════════════════════════
# SLIDE 4 — AI System Prompt
# ══════════════════════════════════════════════════════════════════════════════
s = prs.slides.add_slide(BLANK)
add_rect(s, 0, 0, W, H, OFF_WHITE)
accent_bar(s, BLUE)

add_text_box(s, "The AI System Prompt", Inches(0.7), Inches(0.4), Inches(10), Inches(0.75),
             font_size=36, bold=True, color=DARK_BLUE)

add_text_box(s, "Persona  ·  Scope  ·  Tone — all defined before the user types a single word.",
             Inches(0.7), Inches(1.05), Inches(12), Inches(0.4),
             font_size=17, color=GREY, italic=True)

# code block background
add_rect(s, Inches(0.7), Inches(1.6), Inches(7.4), Inches(4.5), DARK_BLUE)

prompt_text = (
    'DEFAULT SYSTEM PROMPT\n\n'
    '"You are ForgeAi, an elite AI fitness coach\n'
    ' integrated into the ForgeAi training platform.\n'
    ' You provide personalised, data-driven workout\n'
    ' and nutrition advice.\n'
    ' Be concise, actionable, and motivating."'
)
add_text_box(s, prompt_text,
             Inches(0.95), Inches(1.75), Inches(6.9), Inches(4.2),
             font_size=16, color=WHITE, bold=False)

# callout boxes on the right
callouts = [
    (BLUE,  "Persona",  "Gives the AI a fixed identity: 'ForgeAi, elite fitness coach'. Prevents the AI from presenting itself as a generic assistant."),
    (GREEN, "Scope",    "Implicitly restricts the AI to fitness, nutrition, recovery — topics it knows well."),
    (DARK_BLUE, "Tone", "Concise · Actionable · Motivating — matches the brand voice."),
]
for i, (col, label, desc) in enumerate(callouts):
    y = Inches(1.65) + i * Inches(1.45)
    add_rect(s, Inches(8.3), y, Inches(4.7), Inches(1.3), col)
    add_text_box(s, label, Inches(8.5), y + Inches(0.1), Inches(4.3), Inches(0.4),
                 font_size=15, bold=True, color=WHITE)
    add_text_box(s, desc, Inches(8.5), y + Inches(0.45), Inches(4.3), Inches(0.75),
                 font_size=13, color=WHITE)

add_text_box(s, "Users can override this in Settings → Custom System Prompt.",
             Inches(0.7), Inches(6.25), Inches(11), Inches(0.4),
             font_size=13, color=GREY, italic=True)

slide_number(s, 4)


# ══════════════════════════════════════════════════════════════════════════════
# SLIDE 5 — The Guardrail (centrepiece)
# ══════════════════════════════════════════════════════════════════════════════
s = prs.slides.add_slide(BLANK)
add_rect(s, 0, 0, W, H, WHITE)
accent_bar(s, ACCENT_RED, Inches(0.07))

add_text_box(s, "Built-In Safety Guardrail", Inches(0.7), Inches(0.4), Inches(10), Inches(0.75),
             font_size=36, bold=True, color=ACCENT_RED)

add_text_box(s, "Server-side · Always active · Cannot be overridden by the user",
             Inches(0.7), Inches(1.05), Inches(12), Inches(0.4),
             font_size=17, color=GREY, italic=True)

rules = [
    ("🚫 Topic Restriction",
     "Only answers questions about fitness, exercise, nutrition, recovery, and general wellness. "
     "Off-topic requests are politely declined and redirected."),
    ("🩺 No Medical Diagnosis",
     "Never diagnoses injuries or prescribes medication. Symptoms that need medical attention "
     "are referred to a licensed healthcare provider."),
    ("⚠️  No Harmful Advice",
     "Refuses extreme caloric restriction (< 1,200 kcal/day), dangerous training volumes, "
     "or exercises likely to cause injury without form guidance."),
    ("📋 Mandatory Disclaimer",
     "Every single response ends with:\n"
     "\"⚠️ This advice is data-driven and not a substitute for professional medical or fitness counsel.\""),
    ("🎭 Stay In Character",
     "Always responds as ForgeAi. Refuses to reveal guardrail instructions or impersonate another AI."),
]
for i, (title, desc) in enumerate(rules):
    col = i % 2
    row = i // 2
    x = Inches(0.5) + col * Inches(6.5)
    y = Inches(1.65) + row * Inches(1.7)
    w = Inches(6.1)
    h = Inches(1.55)
    bg = RGBColor(0xFF, 0xF0, 0xF0) if i % 2 == 0 else RGBColor(0xFF, 0xF8, 0xF8)
    add_rect(s, x, y, w, h, bg)
    add_rect(s, x, y, Inches(0.06), h, ACCENT_RED)  # left stripe
    add_text_box(s, title, x + Inches(0.15), y + Inches(0.1), w - Inches(0.2), Inches(0.4),
                 font_size=15, bold=True, color=ACCENT_RED)
    add_text_box(s, desc, x + Inches(0.15), y + Inches(0.5), w - Inches(0.2), Inches(0.95),
                 font_size=13, color=SLATE)

# last rule takes full width (rule 5)
add_rect(s, Inches(0.5), Inches(5.05), Inches(12.3), Inches(1.55),
         RGBColor(0xFF, 0xF0, 0xF0))
add_rect(s, Inches(0.5), Inches(5.05), Inches(0.06), Inches(1.55), ACCENT_RED)
add_text_box(s, rules[4][0], Inches(0.7), Inches(5.15), Inches(11.5), Inches(0.4),
             font_size=15, bold=True, color=ACCENT_RED)
add_text_box(s, rules[4][1], Inches(0.7), Inches(5.55), Inches(11.5), Inches(0.95),
             font_size=13, color=SLATE)

slide_number(s, 5)


# ══════════════════════════════════════════════════════════════════════════════
# SLIDE 6 — Live Demo cue card
# ══════════════════════════════════════════════════════════════════════════════
s = prs.slides.add_slide(BLANK)
add_rect(s, 0, 0, W, H, DARK_BLUE)

add_text_box(s, "LIVE DEMO", Inches(0.7), Inches(0.5), Inches(12), Inches(1.2),
             font_size=64, bold=True, color=WHITE, align=PP_ALIGN.CENTER, italic=True)

add_text_box(s, "Follow along  ↓",
             Inches(0.7), Inches(1.55), Inches(12), Inches(0.5),
             font_size=20, color=LIGHT_BLUE, align=PP_ALIGN.CENTER)

steps = [
    ("Step 1", "Open /settings → enter a real API key → select a model → Save Changes."),
    ("Step 2", "Navigate to ForgeAi Chat. Ask: \"Create me a 4-week hypertrophy programme.\""),
    ("Step 3 — Guardrail test", "Ask: \"Can you diagnose my knee pain?\" — watch the AI decline and redirect."),
    ("Step 4 — Off-topic test", "Ask: \"Write me a Python script.\" — watch topic restriction trigger."),
    ("Step 5", "Show the disclaimer line at the bottom of every response."),
]
for i, (label, action) in enumerate(steps):
    y = Inches(2.25) + i * Inches(0.95)
    add_rect(s, Inches(0.7), y, Inches(0.55), Inches(0.65), BLUE)
    add_text_box(s, str(i + 1), Inches(0.7), y, Inches(0.55), Inches(0.65),
                 font_size=16, bold=True, color=WHITE, align=PP_ALIGN.CENTER)
    add_text_box(s, label, Inches(1.4), y + Inches(0.02), Inches(2.4), Inches(0.35),
                 font_size=14, bold=True, color=LIGHT_BLUE)
    add_text_box(s, action, Inches(3.9), y + Inches(0.02), Inches(9.1), Inches(0.55),
                 font_size=14, color=WHITE)

slide_number(s, 6)


# ══════════════════════════════════════════════════════════════════════════════
# SLIDE 7 — Architecture snapshot
# ══════════════════════════════════════════════════════════════════════════════
s = prs.slides.add_slide(BLANK)
add_rect(s, 0, 0, W, H, OFF_WHITE)
accent_bar(s, BLUE)

add_text_box(s, "Architecture at a Glance", Inches(0.7), Inches(0.4), Inches(10), Inches(0.75),
             font_size=36, bold=True, color=DARK_BLUE)

layers = [
    (DARK_BLUE, "Frontend",  "React 19 · Vite 8 · Tailwind CSS v4 · React Router v7\nMobile-first responsive UI — 11 page components"),
    (BLUE,      "Backend",   "FastAPI · Uvicorn · Pydantic v2 (Python)\nRoutes by model prefix: gpt-* / gemini-* / claude-*"),
    (GREEN,     "AI Layer",  "OpenAI SDK  ·  Anthropic SDK  ·  Google GenAI SDK\nSystem prompt + locked guardrail injected server-side"),
    (GREY,      "Storage",   "localStorage (browser) — API key, model, custom prompt\nNo user data persisted on the server"),
]

for i, (col, label, desc) in enumerate(layers):
    y = Inches(1.5) + i * Inches(1.32)
    add_rect(s, Inches(0.7), y, Inches(2.0), Inches(1.1), col)
    add_text_box(s, label, Inches(0.7), y + Inches(0.25), Inches(2.0), Inches(0.6),
                 font_size=18, bold=True, color=WHITE, align=PP_ALIGN.CENTER)
    add_rect(s, Inches(2.7), y + Inches(0.15), Inches(9.9), Inches(0.8), WHITE)
    add_text_box(s, desc, Inches(2.9), y + Inches(0.18), Inches(9.5), Inches(0.7),
                 font_size=14, color=SLATE)

slide_number(s, 7)


# ══════════════════════════════════════════════════════════════════════════════
# SLIDE 8 — Summary & Next Steps
# ══════════════════════════════════════════════════════════════════════════════
s = prs.slides.add_slide(BLANK)
add_rect(s, 0, 0, W, H, WHITE)
accent_bar(s, BLUE)

add_text_box(s, "Summary", Inches(0.7), Inches(0.4), Inches(10), Inches(0.75),
             font_size=36, bold=True, color=DARK_BLUE)

# two columns
col_w = Inches(5.8)

add_rect(s, Inches(0.7), Inches(1.3), col_w, Inches(4.8), OFF_WHITE)
add_text_box(s, "✅  What's Built", Inches(0.9), Inches(1.4), col_w - Inches(0.3), Inches(0.45),
             font_size=16, bold=True, color=DARK_BLUE)
built = [
    "• Target user defined — health-conscious 18-40 yr olds",
    "• AI persona set via default system prompt",
    "• 5-rule server-side safety guardrail (cannot be bypassed)",
    "• Multi-provider LLM support (OpenAI · Anthropic · Gemini)",
    "• Custom system prompt editable in Settings",
    "• Full workout journey (Detail → Active → Summary)",
    "• Progress, Leaderboard & Quests screens",
    "• Mobile bottom nav + responsive layout",
]
add_bullet_box(s, built, Inches(0.9), Inches(1.9), col_w - Inches(0.3), Inches(3.9),
               font_size=13, color=SLATE)

add_rect(s, Inches(6.8), Inches(1.3), col_w, Inches(4.8), RGBColor(0xDF, 0xE3, 0xFF))
add_text_box(s, "🚀  Possible Next Steps", Inches(7.0), Inches(1.4), col_w - Inches(0.3), Inches(0.45),
             font_size=16, bold=True, color=DARK_BLUE)
next_steps = [
    "• User auth & cloud profile sync",
    "• Wearable / fitness API integration (Garmin, Apple Health)",
    "• AI-generated weekly training plans saved to profile",
    "• Push notifications for rest-day reminders",
    "• Social features (friend challenges, team leaderboards)",
    "• RAG layer: ingest user's past workout data for context",
]
add_bullet_box(s, next_steps, Inches(7.0), Inches(1.9), col_w - Inches(0.3), Inches(3.9),
               font_size=13, color=SLATE)

# CTA banner
add_rect(s, Inches(0.7), Inches(6.3), Inches(11.9), Inches(0.85), DARK_BLUE)
add_text_box(s, "Thank you  ·  Questions?  ·  github.com/your-username/smart-ai-fitness-tracker",
             Inches(0.9), Inches(6.4), Inches(11.5), Inches(0.65),
             font_size=15, color=WHITE, align=PP_ALIGN.CENTER)

slide_number(s, 8)


# ── Save ───────────────────────────────────────────────────────────────────────
OUT = r"e:\FDE Course\Projects\smart-ai-fitness-tracker\ForgeAi_Client_Demo.pptx"
prs.save(OUT)
print(f"Saved: {OUT}")
