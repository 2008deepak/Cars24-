"""
Generate Cars24 Clone PPTX from PPT_CONTENT.md structure.
Requires: pip install python-pptx
Run:    python generate_ppt.py
Output: Cars24_Clone_Project_Presentation.pptx
"""

from pptx import Presentation
from pptx.util import Inches, Pt, Emu
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.enum.shapes import MSO_SHAPE
from pptx.oxml.ns import qn

# ---------- Theme Colors ----------
DARK   = RGBColor(0x0F, 0x17, 0x2A)   # deep navy
BLUE   = RGBColor(0x25, 0x63, 0xEB)   # primary blue
LIGHT  = RGBColor(0xF1, 0xF5, 0xF9)   # light gray
WHITE  = RGBColor(0xFF, 0xFF, 0xFF)
ACCENT = RGBColor(0x10, 0xB9, 0x81)   # emerald accent
GRAY   = RGBColor(0x64, 0x74, 0x8B)   # muted gray

prs = Presentation()
prs.slide_width  = Inches(13.333)
prs.slide_height = Inches(7.5)
SW, SH = prs.slide_width, prs.slide_height
BLANK = prs.slide_layouts[6]


def add_slide():
    return prs.slides.add_slide(BLANK)


def add_rect(slide, x, y, w, h, fill, line=None):
    shape = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, x, y, w, h)
    shape.fill.solid()
    shape.fill.fore_color.rgb = fill
    if line is None:
        shape.line.fill.background()
    else:
        shape.line.color.rgb = line
        shape.line.width = Pt(1)
    shape.shadow.inherit = False
    return shape


def add_text(slide, x, y, w, h, runs, size=18, color=WHITE, bold=False,
             align=PP_ALIGN.LEFT, font="Calibri", anchor=MSO_ANCHOR.TOP,
             line_spacing=1.0, space_after=4):
    """
    runs: list of paragraphs. Each paragraph is a list of (text, dict) tuples
          or a plain string.
    """
    tb = slide.shapes.add_textbox(x, y, w, h)
    tf = tb.text_frame
    tf.word_wrap = True
    tf.vertical_anchor = anchor
    tf.margin_left = Inches(0.05)
    tf.margin_right = Inches(0.05)
    tf.margin_top = Inches(0.02)
    tf.margin_bottom = Inches(0.02)

    for i, para in enumerate(runs):
        p = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
        p.alignment = align
        p.line_spacing = line_spacing
        p.space_after = Pt(space_after)
        if isinstance(para, str):
            para = [(para, {})]
        for text, style in para:
            r = p.add_run()
            r.text = text
            f = r.font
            f.size = Pt(style.get("size", size))
            f.bold = style.get("bold", bold)
            f.italic = style.get("italic", False)
            f.color.rgb = style.get("color", color)
            f.name = style.get("font", font)
    return tb


def slide_header(slide, title, subtitle=None, num=None):
    # Top band
    add_rect(slide, 0, 0, SW, Inches(1.15), DARK)
    add_rect(slide, 0, Inches(1.15), SW, Inches(0.06), ACCENT)
    # Title
    add_text(slide, Inches(0.6), Inches(0.18), Inches(11), Inches(0.75),
             [[(title, {"size": 34, "bold": True, "color": WHITE})]],
             anchor=MSO_ANCHOR.MIDDLE)
    if subtitle:
        add_text(slide, Inches(0.6), Inches(0.88), Inches(11.5), Inches(0.35),
                 [[(subtitle, {"size": 14, "color": RGBColor(0xC7, 0xD2, 0xFE)})]],
                 anchor=MSO_ANCHOR.MIDDLE)
    if num:
        add_text(slide, SW - Inches(0.9), Inches(0.25), Inches(0.7), Inches(0.6),
                 [[(num, {"size": 20, "bold": True, "color": ACCENT})]],
                 align=PP_ALIGN.RIGHT, anchor=MSO_ANCHOR.MIDDLE)


def footer(slide, page_num):
    add_rect(slide, 0, SH - Inches(0.34), SW, Inches(0.34), LIGHT)
    add_text(slide, Inches(0.5), SH - Inches(0.32), Inches(8), Inches(0.3),
             [[("Cars24 Clone — Pre-Owned Car Marketplace", {"size": 10, "color": GRAY})]],
             anchor=MSO_ANCHOR.MIDDLE)
    add_text(slide, SW - Inches(1.2), SH - Inches(0.32), Inches(0.8), Inches(0.3),
             [[(str(page_num), {"size": 10, "color": GRAY})]],
             align=PP_ALIGN.RIGHT, anchor=MSO_ANCHOR.MIDDLE)


def bullet_block(slide, x, y, w, h, items, size=15, color=RGBColor(0x1E, 0x29, 0x3B),
                 gap=6, marker="▪ ", marker_color=ACCENT):
    """items: list of (text, level) or plain strings."""
    tb = slide.shapes.add_textbox(x, y, w, h)
    tf = tb.text_frame
    tf.word_wrap = True
    tf.margin_left = Inches(0.05)
    tf.margin_right = Inches(0.05)
    tf.margin_top = Inches(0.02)
    tf.margin_bottom = Inches(0.02)

    for i, item in enumerate(items):
        if isinstance(item, tuple):
            text, level = item
        else:
            text, level = item, 0
        p = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
        p.line_spacing = 1.05
        p.space_after = Pt(gap)
        p.space_before = Pt(0)
        indent = "    " * level
        m = p.add_run()
        m.text = marker if level == 0 else "–"
        m.font.size = Pt(size)
        m.font.bold = True
        m.font.color.rgb = marker_color if level == 0 else GRAY
        m.font.name = "Calibri"
        r = p.add_run()
        r.text = indent + text
        r.font.size = Pt(size - (1 if level else 0))
        r.font.color.rgb = color
        r.font.name = "Calibri"
        r.font.bold = False
    return tb


def two_column(slide, left_items, right_items, y=Inches(1.55), size=14):
    col_w = Inches(5.9)
    gap = Inches(0.4)
    x1 = Inches(0.5)
    x2 = SW - Inches(0.5) - col_w
    bullet_block(slide, x1, y, col_w, SH - y - Inches(0.5), left_items, size=size)
    bullet_block(slide, x2, y, col_w, SH - y - Inches(0.5), right_items, size=size)


def screenshot_placeholder(slide, x, y, w, h, label):
    add_rect(slide, x, y, w, h, LIGHT, line=RGBColor(0xC9, 0xD6, 0xE8))
    add_rect(slide, x, y, w, Inches(0.34), BLUE)
    add_text(slide, x, y, w, Inches(0.34),
             [[(label, {"size": 13, "bold": True, "color": WHITE})]],
             align=PP_ALIGN.CENTER, anchor=MSO_ANCHOR.MIDDLE)
    add_text(slide, x, y + Inches(0.4), w, h - Inches(0.4),
             [[("Insert screenshot here", {"size": 14, "color": GRAY, "italic": True})]],
             align=PP_ALIGN.CENTER, anchor=MSO_ANCHOR.MIDDLE)


# =========================================================
# SLIDE 1 — TITLE
# =========================================================
s = add_slide()
add_rect(s, 0, 0, SW, SH, DARK)
# Decorative accent shapes
add_rect(s, Inches(0), Inches(0), Inches(0.25), SH, ACCENT)
add_rect(s, Inches(0.5), Inches(1.9), Inches(3), Inches(0.06), BLUE)
add_text(s, Inches(0.7), Inches(1.1), Inches(11.5), Inches(1.0),
         [[("CARS24 CLONE", {"size": 54, "bold": True, "color": WHITE})]])
add_text(s, Inches(0.7), Inches(2.2), Inches(11.5), Inches(0.8),
         [[("Buy & Sell Used Cars", {"size": 30, "color": ACCENT, "bold": True})]])
add_text(s, Inches(0.7), Inches(3.1), Inches(11.5), Inches(0.6),
         [[("A Full-Stack Pre-Owned Car Marketplace Platform for India", {"size": 18, "color": RGBColor(0xC7, 0xD2, 0xFE)})]])
add_text(s, Inches(0.7), Inches(4.6), Inches(11.5), Inches(1.5), [
    [("Presented by:  ", {"size": 16, "bold": True, "color": ACCENT}), ("[Your Name]", {"size": 16, "color": WHITE})],
    [("Project Type:  ", {"size": 16, "bold": True, "color": ACCENT}), ("Full-Stack Web Application", {"size": 16, "color": WHITE})],
    [("Tech Stack:  ", {"size": 16, "bold": True, "color": ACCENT}), ("Next.js 16 • React 19 • ASP.NET Core 9.0 • MongoDB", {"size": 16, "color": WHITE})],
    [("Date:  ", {"size": 16, "bold": True, "color": ACCENT}), ("December 2026", {"size": 16, "color": WHITE})],
], space_after=8)

# =========================================================
# SLIDE 2 — PROJECT OVERVIEW
# =========================================================
s = add_slide()
slide_header(s, "Project Overview", "What is Cars24 Clone?", "02")
add_rect(s, Inches(0.5), Inches(1.55), SW - Inches(1), Inches(0.06), LIGHT)
add_text(s, Inches(0.5), Inches(1.65), SW - Inches(1), Inches(0.4),
         [[("A full-stack web application replicating the Cars24 platform for buying and selling pre-owned cars in India.", {"size": 16, "color": DARK})]])
two_column(
    s,
    [
        "Buy & sell used cars with advanced search & filters",
        "Smart search with fuzzy / typo-tolerant matching",
        "Dynamic, location- and season-aware pricing",
        "Vehicle history & challan (traffic fine) checks",
        "EMI calculator and maintenance cost estimator",
    ],
    [
        "User authentication, wishlist, appointments",
        "Push notifications via Firebase FCM",
        "Referral & wallet rewards system",
        "Interactive map with 20 Indian cities",
        "Mobile-first responsive UI",
    ],
    size=14
)
footer(s, 2)

# =========================================================
# SLIDE 3 — PROBLEM STATEMENT
# =========================================================
s = add_slide()
slide_header(s, "Problem Statement", "Why this project exists", "03")
add_rect(s, Inches(0.5), Inches(1.55), SW - Inches(1), Inches(0.06), LIGHT)
add_text(s, Inches(0.5), Inches(1.65), SW - Inches(1), Inches(0.4),
         [[("Key problems in the Indian used-car market:", {"size": 16, "bold": True, "color": DARK})]])
items = [
    ("Fragmented experience — buyers visit multiple sites for search, pricing, history, financing, and service booking.", 0),
    ("Opaque pricing — prices don't adjust for location, season, fuel type, or vehicle condition.", 0),
    ("No reliable vehicle-history verification — hard to check insurance, PUC, fitness, loan status, accident, or stolen records in one place.", 0),
    ("Poor search usability — typo-sensitive searches return no results; no tolerance for misspelled brands or models.", 0),
    ("No location or seasonal awareness — demand varies by city (metro vs hilly) and season (monsoon, winter, summer).", 0),
    ("No user incentives — no referral rewards or wallet system to build trust and repeat usage.", 0),
]
bullet_block(s, Inches(0.6), Inches(2.2), SW - Inches(1.2), Inches(4.2), items, size=14, gap=10)
add_rect(s, Inches(0.5), Inches(6.35), SW - Inches(1), Inches(0.06), LIGHT)
add_text(s, Inches(0.6), Inches(6.45), SW - Inches(1.2), Inches(0.6),
         [[("Goal: ", {"size": 15, "bold": True, "color": ACCENT}),
           ("Build a single transparent, user-friendly platform that solves all of the above.", {"size": 15, "color": DARK})]])
footer(s, 3)

# =========================================================
# SLIDE 4 — SOLUTION & KEY FEATURES
# =========================================================
s = add_slide()
slide_header(s, "Solution & Key Features", "What the platform delivers", "04")
add_rect(s, Inches(0.5), Inches(1.55), SW - Inches(1), Inches(0.06), LIGHT)
add_text(s, Inches(0.5), Inches(1.65), SW - Inches(1), Inches(0.4),
         [[("Core capabilities grouped by category:", {"size": 16, "bold": True, "color": DARK})]])
two_column(
    s,
    [
        [("Core Marketplace", {"size": 14, "bold": True, "color": BLUE})],
        "Buy Cars — advanced search (brand, fuel, transmission, year, price, mileage, location) + grid & map view",
        "Sell Cars — multi-step listing form",
        "Car Details — full vehicle information pages",
        "Featured Cars — curated verified listings",
        [("Smart Search & Pricing", {"size": 14, "bold": True, "color": BLUE})],
        "Custom search engine — Levenshtein distance, weighted scoring",
        "Dynamic Pricing Engine — location-aware (hilly/metro) & season-aware (monsoon/winter/summer)",
    ],
    [
        [("Services & Tools", {"size": 14, "bold": True, "color": BLUE})],
        "Car Check — insurance, PUC, fitness, loan, stolen, accident history",
        "Challan Check — traffic fines by registration number",
        "EMI Calculator — tenure, interest, down payment",
        "Maintenance Estimator — cost predictions & saving tips (12+ brands)",
        [("User Features", {"size": 14, "bold": True, "color": BLUE})],
        "JWT auth with referral codes, wishlist, appointments",
        "Firebase push notifications",
        "Referral & Earn — points and wallet balance",
        [("Maps & Location", {"size": 14, "bold": True, "color": BLUE})],
        "Leaflet interactive map with listings & service centers",
        "Auto geolocation; 20 pre-configured Indian cities",
    ],
    size=12.5
)
footer(s, 4)

# =========================================================
# SLIDE 5 — TECH STACK
# =========================================================
s = add_slide()
slide_header(s, "Tech Stack", "Modern, resilient full-stack architecture", "05")
add_rect(s, Inches(0.5), Inches(1.55), SW - Inches(1), Inches(0.06), LIGHT)

# Frontend card
card1 = add_rect(s, Inches(0.6), Inches(1.75), Inches(5.9), Inches(2.6), RGBColor(0xF8, 0xFA, 0xFC), line=RGBColor(0xE2, 0xE8, 0xF0))
add_text(s, Inches(0.9), Inches(1.9), Inches(5.3), Inches(0.4),
         [[("FRONTEND", {"size": 15, "bold": True, "color": BLUE})]])
add_text(s, Inches(0.9), Inches(2.4), Inches(5.4), Inches(1.9), [
    [("Next.js 16 (App Router) + React 19 + TypeScript", {"size": 13, "color": DARK})],
    [("Tailwind CSS v4 + shadcn/ui", {"size": 13, "color": DARK})],
    [("Leaflet — interactive maps", {"size": 13, "color": DARK})],
    [("Fuse.js — fuzzy search", {"size": 13, "color": DARK})],
    [("Firebase FCM — push notifications", {"size": 13, "color": DARK})],
], space_after=5)

# Backend card
card2 = add_rect(s, Inches(6.8), Inches(1.75), Inches(5.9), Inches(2.6), RGBColor(0xF8, 0xFA, 0xFC), line=RGBColor(0xE2, 0xE8, 0xF0))
add_text(s, Inches(7.1), Inches(1.9), Inches(5.3), Inches(0.4),
         [[("BACKEND", {"size": 15, "bold": True, "color": ACCENT})]])
add_text(s, Inches(7.1), Inches(2.4), Inches(5.4), Inches(1.9), [
    [("ASP.NET Core 9.0 Web API + C#", {"size": 13, "color": DARK})],
    [("MongoDB Atlas (with in-memory fallback)", {"size": 13, "color": DARK})],
    [("JWT auth + BCrypt password hashing", {"size": 13, "color": DARK})],
    [("Firebase Admin SDK — server notifications", {"size": 13, "color": DARK})],
], space_after=5)

# Resilience highlight
add_rect(s, Inches(0.6), Inches(4.55), Inches(12.1), Inches(1.15), RGBColor(0xE8, 0xF4, 0xFD), line=BLUE)
add_text(s, Inches(0.9), Inches(4.7), Inches(11.5), Inches(0.9), [
    [("Architecture Highlight:  ", {"size": 14, "bold": True, "color": BLUE}),
     ("Resilient dual-path design — every backend service works with MongoDB OR an in-memory store, so the app runs even without a database connection.", {"size": 14, "color": DARK})],
])
footer(s, 5)

# =========================================================
# SLIDE 6 — OUTPUT SCREENSHOTS
# =========================================================
s = add_slide()
slide_header(s, "Output Screenshots", "Capture and insert live app images", "06")
add_rect(s, Inches(0.5), Inches(1.55), SW - Inches(1), Inches(0.06), LIGHT)
add_text(s, Inches(0.6), Inches(1.65), SW - Inches(1.2), Inches(0.4),
         [[("Run the app (npm run dev / dotnet run), navigate to each page, capture screenshots, and insert below.", {"size": 14, "italic": True, "color": GRAY})]])

# Two rows of placeholders
positions = [
    (Inches(0.6),  Inches(2.2),  Inches(3.9), Inches(2.1), "Homepage — Featured Cars"),
    (Inches(4.75), Inches(2.2),  Inches(3.9), Inches(2.1), "Search Results — Grid + Map"),
    (Inches(8.9),  Inches(2.2),  Inches(3.9), Inches(2.1), "Car Details + Price Badge"),
    (Inches(0.6),  Inches(4.5),  Inches(3.9), Inches(2.1), "EMI Calculator"),
    (Inches(4.75), Inches(4.5),  Inches(3.9), Inches(2.1), "Maintenance Estimator"),
    (Inches(8.9),  Inches(4.5),  Inches(3.9), Inches(2.1), "Interactive Map"),
]
for x, y, w, h, label in positions:
    screenshot_placeholder(s, x, y, w, h, label)

add_rect(s, Inches(0.5), Inches(6.8), SW - Inches(1), Inches(0.04), LIGHT)
add_text(s, Inches(0.6), Inches(6.9), SW - Inches(1.2), Inches(0.4),
         [[("Tip: Also capture Wallet page, Car Check / Challan Check results, and the Dynamic Pricing adjustment tooltip.", {"size": 12, "italic": True, "color": GRAY})]])
footer(s, 6)

# =========================================================
# SLIDE 7 — INDUSTRY DETAIL
# =========================================================
s = add_slide()
slide_header(s, "Industry Detail", "Indian pre-owned car market context", "07")
add_rect(s, Inches(0.5), Inches(1.55), SW - Inches(1), Inches(0.06), LIGHT)
two_column(
    s,
    [
        [("Market Overview", {"size": 14, "bold": True, "color": BLUE})],
        "Pre-owned car market in India is large and growing faster than the new-car market.",
        "Long dominated by unorganized local dealers.",
        "Organized players are gaining share through transparency & standardization.",
        [("Key Growth Drivers", {"size": 14, "bold": True, "color": BLUE})],
        "Rising fuel prices → demand for fuel-efficient & electric vehicles",
        "Increasing urbanization & personal mobility needs",
        "Post-pandemic digitalization & online car buying",
        "Growing trust in organized players (warranties, inspections)",
    ],
    [
        [("Major Competitors", {"size": 14, "bold": True, "color": ACCENT})],
        "Cars24, CarDekho, CarTrade, Droom, OLX Autos",
        [("How This Project Addresses Gaps", {"size": 14, "bold": True, "color": ACCENT})],
        "Transparent dynamic pricing based on real-world factors",
        "One-stop platform: search + history + financing + maintenance",
        "Trust features: verified sellers, vehicle history checks",
        "Localized for India: 20 cities, INR pricing, regional fuel/season rules",
    ],
    size=13
)
footer(s, 7)

# =========================================================
# SLIDE 8 — KNOWLEDGE DETAILS
# =========================================================
s = add_slide()
slide_header(s, "Knowledge Details", "Technical learnings & skills demonstrated", "08")
add_rect(s, Inches(0.5), Inches(1.55), SW - Inches(1), Inches(0.06), LIGHT)
two_column(
    s,
    [
        [("Full-Stack Development", {"size": 14, "bold": True, "color": BLUE})],
        "End-to-end flow: database → ASP.NET Core API → Next.js UI",
        [("Authentication & Security", {"size": 14, "bold": True, "color": BLUE})],
        "JWT-based stateless authentication",
        "BCrypt password hashing",
        [("Search Algorithms", {"size": 14, "bold": True, "color": BLUE})],
        "Levenshtein distance for typo-tolerant fuzzy matching",
        "Weighted relevance scoring (brand, model, location, recency)",
        "Fuse.js for search-as-you-type suggestions",
    ],
    [
        [("Dynamic Pricing Logic", {"size": 14, "bold": True, "color": ACCENT})],
        "Multi-rule engine: vehicle type, fuel, transmission, location, season, fuel-spike months",
        "Price multiplier clamped 0.85x – 1.25x",
        [("Database & Resilience", {"size": 14, "bold": True, "color": ACCENT})],
        "MongoDB Atlas with repository pattern",
        "In-memory fallback for DB outages",
        [("Real-Time & Location", {"size": 14, "bold": True, "color": ACCENT})],
        "Firebase Cloud Messaging push notifications",
        "Leaflet maps + geolocation, 20 Indian cities",
        [("UI/UX", {"size": 14, "bold": True, "color": ACCENT})],
        "Mobile-first, Tailwind v4 + shadcn/ui",
    ],
    size=12.5
)
footer(s, 8)

# =========================================================
# SLIDE 9 — FUTURE SCOPE
# =========================================================
s = add_slide()
slide_header(s, "Future Scope", "Roadmap & expansion opportunities", "09")
add_rect(s, Inches(0.5), Inches(1.55), SW - Inches(1), Inches(0.06), LIGHT)
two_column(
    s,
    [
        [("Short-Term", {"size": 14, "bold": True, "color": BLUE})],
        "AI-based used-car price prediction (ML on historical listings)",
        "Video-based remote car inspection for sellers",
        "Insurance partner integration for instant quotes",
        "Dealer dashboard for inventory management",
        [("Medium-Term", {"size": 14, "bold": True, "color": BLUE})],
        "Native mobile apps (React Native / Flutter) for iOS & Android",
        "Online auction platform for pre-owned cars",
        "Financing partner integration (instant loan approval, EMI on checkout)",
        "Multi-language support (Hindi, regional Indian languages)",
    ],
    [
        [("Long-Term Vision", {"size": 14, "bold": True, "color": ACCENT})],
        "Full dealer management system (DMS)",
        "Blockchain-based vehicle history & ownership records",
        "Expansion to bikes and commercial vehicles",
        "International market expansion beyond India",
    ],
    size=13
)
footer(s, 9)

# =========================================================
# SLIDE 10 — CONCLUSION
# =========================================================
s = add_slide()
add_rect(s, 0, 0, SW, SH, DARK)
add_rect(s, Inches(0), Inches(0), Inches(0.25), SH, ACCENT)
add_text(s, Inches(0.8), Inches(1.3), Inches(11.5), Inches(1.2),
         [[("Conclusion", {"size": 44, "bold": True, "color": WHITE})]])
add_text(s, Inches(0.8), Inches(2.5), Inches(11.5), Inches(0.6),
         [[("Cars24 Clone delivers a complete, transparent pre-owned car marketplace for India —", {"size": 20, "color": RGBColor(0xC7, 0xD2, 0xFE)})]])
add_text(s, Inches(0.8), Inches(3.0), Inches(11.5), Inches(0.6),
         [[("combining smart search, dynamic pricing, vehicle history checks, financing tools, and user rewards in one platform.", {"size": 20, "color": RGBColor(0xC7, 0xD2, 0xFE)})]])
add_rect(s, Inches(0.8), Inches(3.9), Inches(11.5), Inches(0.04), RGBColor(0x33, 0x41, 0x5F))
add_text(s, Inches(0.8), Inches(4.2), Inches(11.5), Inches(1.8), [
    [("Impact", {"size": 18, "bold": True, "color": ACCENT})],
    [("• Solves real user pain points: trust, transparency, and fragmented experience", {"size": 15, "color": WHITE})],
    [("• Demonstrates modern full-stack architecture with resilience and real-time capabilities", {"size": 15, "color": WHITE})],
    [("• Ready for extension into AI pricing, mobile apps, and financing integrations", {"size": 15, "color": WHITE})],
], space_after=8)
add_text(s, Inches(0.8), Inches(6.4), Inches(11.5), Inches(0.6),
         [[("Thank You!", {"size": 28, "bold": True, "color": WHITE})]])

prs.save("Cars24_Clone_Project_Presentation.pptx")
print("Saved: Cars24_Clone_Project_Presentation.pptx")
