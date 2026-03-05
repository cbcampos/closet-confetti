# Closet Confetti Website PRD & User Story Map

**Project:** Closet Confetti Website  
**Date:** March 5, 2026  
**Version:** 1.0  
**Tagline:** @styledwithconfetti  
**Service:** "Style You With Your Existing Wardrobe" — in-home personal styling, no purchase required

---

## 1. Overview & Goals

### Project Overview
Closet Confetti is an in-home personal styling service that transforms clients' existing wardrobes into cohesive, confident looks—without requiring any new purchases. The website serves as the primary digital presence, capturing leads via an intake form and communicating the brand's value proposition.

### Goals
1. **Lead Generation:** Drive traffic to the intake form (closet-confetti-form.netlify.app)
2. **Brand Positioning:** Establish high-end, sophisticated fashion authority
3. **Trust Building:** Showcase service value and client transformations
4. **Conversion:** Convert website visitors into booked style sessions

---

## 2. Target Audience

### Primary Persona: "The Wardrobe-Weary Professional"
- **Age:** 30–50
- **Income:** $75K–$150K+
- **Pain Points:** 
  - Closet full of clothes but "nothing to wear"
  - Morning decision fatigue
  - Wants to look polished but lacks styling knowledge
  - Resents fast fashion; values sustainability
- **Motivation:** Confidence, time savings, maximizing existing investment

### Secondary Persona: "The Life-Transitioning Individual"
- **Age:** 25–55
- **Triggers:** New job, post-pregnancy, divorce, milestone birthday
- **Needs:** Wardrobe refresh without buying new

### Tertiary Persona: "The Style-Curious Minimalist"
- **Age:** 22–40
- **Values:** Quality over quantity, intentional living
- **Appeal:** "Style with what you have" resonates deeply

---

## 3. Core Features & Pages

### Page Structure

| Page | Purpose |
|------|---------|
| **Home** | Hero, value proposition, social proof, CTA |
| **How It Works** | Step-by-step service explanation |
| **About** | Stylist story, philosophy, credentials |
| **Services** | Package options and pricing |
| **Results/Gallery** | Before/after transformations (placeholder) |
| **FAQ** | Common questions addressed |
| **Contact** | Simple contact form |
| **Intake Form** | External link to Netlify form |

### Core Features
1. **Lead Capture:** CTA buttons linking to intake form
2. **Service Showcase:** Clear pricing/packages
3. **Social Proof:** Testimonials section
4. **FAQ Accordion:** Address objections
5. **Instagram Integration:** @styledwithconfetti feed embed
6. **Mobile-Responsive Design:** Critical for fashion audience
7. **Contact/Booking Flow:** Low-friction inquiry option

---

## 4. User Flow

```
Visitor Lands on Home
        │
        ▼
[Hero: "Your Closet, Reimagined"]
        │
        ▼
Scans Value Prop ("Style You With Your Existing Wardrobe")
        │
        ▼
Clicks CTA → Intake Form (External Netlify)
        │
        ▼
OR Explores: How It Works → Services → FAQ
        │
        ▼
Ready to Book → CTA → Intake Form
        │
        ▼
Submits Form → Stylist Receives Notification
        │
        ▼
Stylist Reviews → Schedules Consultation Call
```

### Key Conversion Points
1. **Hero CTA** — Primary conversion to intake
2. **Services Page** — Secondary conversion after consideration
3. **FAQ** — Addresses objections, builds trust
4. **Testimonials** — Social proof before commit

---

## 5. Technical Requirements

### Stack Recommendations
- **Platform:** Next.js, Astro, or static site generator
- **Hosting:** Netlify (matches intake form, free SSL)
- **Styling:** Tailwind CSS with custom theme
- **Forms:** Link to external Netlify form (no backend needed)
- **Images:** Optimized WebP/AVIF, lazy loading
- **Performance:** Lighthouse 90+ target

### Integrations
- **Instagram:** @styledwithconfetti feed via embedding (Elfsight, Juicer, or custom)
- **Analytics:** Google Analytics 4
- **SEO:** Meta tags, sitemap, structured data (LocalBusiness)

### SEO Keywords
- "personal stylist [city]"
- "wardrobe styling"
- "in-home personal styling"
- "style with existing wardrobe"
- "sustainable fashion styling"

---

## 6. Design Specs

### Aesthetic Match
*Must mirror intake form: clean white background, refined typography, elegant and sophisticated, high-end fashion feel.*

### Color Palette
| Role | Color | Hex |
|------|-------|-----|
| Primary | Coral | #FF6B6B |
| Secondary | Teal | #20B2AA |
| Accent | Gold | #D4AF37 |
| Accent 2 | Lavender | #E6E6FA |
| Background | Pure White | #FFFFFF |
| Text Primary | Charcoal | #333333 |
| Text Secondary | Warm Gray | #666666 |

### Typography
- **Headings:** Serif font (e.g., Playfair Display, Cormorant Garamond) — elegant, editorial
- **Body:** Clean sans-serif (e.g., Lato, Source Sans Pro) — readable, modern
- **Scale:** H1: 48–64px, H2: 32–42px, Body: 16–18px

### Visual Guidelines
- **Whitespace:** Generous—luxury = breathing room
- **Imagery:** High-quality fashion photography, warm lighting, natural tones
- **Buttons:** Rounded corners, coral primary, teal/gold accents
- **Icons:** Thin-line, minimal—match typography elegance
- **Backgrounds:** White main, subtle gradient or texture sections (lavender tint optional)

### Layout Principles
- Single-column mobile, max-width 1200px desktop
- Center-aligned hero with generous padding
- Card-based services with subtle shadows
- Smooth scroll animations (fade-in on scroll)

---

## 7. User Story Map

### Epic: Website Discovery & Conversion

```
┌─────────────────────────────────────────────────────────────────────────┐
│ USER STORIES - PRIORITY ORDER                                           │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  [DISCOVERY]                                                            │
│  ┌─────────────────────────────────────────────────────────────────┐   │
│  │ As a visitor, I want to understand what Closet Confetti offers  │   │
│  │ so I can determine if it's right for me                         │   │
│  └─────────────────────────────────────────────────────────────────┘   │
│       │                                                                    │
│       ▼                                                                    │
│  [UNDERSTANDING]                                                         │
│  ┌─────────────────────────────────────────────────────────────────┐   │
│  │ As a curious visitor, I want to see how the service works      │   │
│  │ so I can evaluate the process                                   │   │
│  └─────────────────────────────────────────────────────────────────┘   │
│       │                                                                    │
│       ▼                                                                    │
│  [VALIDATION]                                                            │
│  ┌─────────────────────────────────────────────────────────────────┐   │
│  │ As a skeptical visitor, I want to read testimonials and see    │   │
│  │ results so I can trust the service delivers                     │   │
│  └─────────────────────────────────────────────────────────────────┘   │
│       │                                                                    │
│       ▼                                                                    │
│  [CONVERSION]                                                            │
│  ┌─────────────────────────────────────────────────────────────────┐   │
│  │ As a motivated visitor, I want to book a style session         │   │
│  │ so I can transform my wardrobe                                  │   │
│  └─────────────────────────────────────────────────────────────────┘   │
│       │                                                                    │
│       ▼                                                                    │
│  [ENGAGEMENT]                                                            │
│  ┌─────────────────────────────────────────────────────────────────┐   │
│  │ As a follower, I want to see the stylist's work and personality│   │
│  │ so I can stay connected and refer others                        │   │
│  └─────────────────────────────────────────────────────────────────┘   │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────┘
```

### Detailed User Stories

| ID | Priority | Epic | Story |
|----|----------|------|-------|
| US-01 | P0 | Discovery | As a visitor, I land on the homepage and immediately understand the value proposition ("Style You With Your Existing Wardrobe") within 3 seconds |
| US-02 | P0 | Conversion | As a motivated user, I click the CTA and am taken directly to the intake form |
| US-03 | P0 | Understanding | As a curious visitor, I read "How It Works" and understand the 3-step process |
| US-04 | P1 | Understanding | As a potential client, I view service packages and pricing to decide which fits my needs |
| US-05 | P1 | Validation | As a skeptical visitor, I read testimonials from past clients to build trust |
| US-06 | P1 | Validation | As a skeptical visitor, I read the FAQ to address my concerns |
| US-07 | P1 | Understanding | As a visitor, I learn about the stylist's background and philosophy |
| US-08 | P2 | Engagement | As a social media follower, I see the Instagram feed embedded and can click through to follow @styledwithconfetti |
| US-09 | P2 | Conversion | As a visitor not ready to commit, I can submit a contact form for questions |
| US-10 | P3 | Validation | As a visitor, I see before/after gallery images to visualize potential results |

### Story Mapping Visual

```
        ┌─────────────┐     ┌─────────────┐     ┌─────────────┐
        │  DISCOVERY  │     │ UNDERSTANDING│     │ VALIDATION  │
        └──────┬──────┘     └──────┬──────┘     └──────┬──────┘
               │                   │                   │
    ┌──────────┼──────────┐ ┌──────┼──────┐ ┌─────────┼─────────┐
    │          │          │ │      │      │ │         │         │
    ▼          ▼          ▼ ▼      ▼      ▼ ▼         ▼         ▼
┌───────┐ ┌───────┐ ┌───────┐┌─────┐┌─────┐┌──────┐┌───────┐┌──────┐
│ Hero  │ │ How   │ │Services││FAQ  ││Testi-││About  ││Gallery││Insta │
│Value  │ │ It    │ │Pricing ││     ││monials││       ││       ││Feed  │
│Prop   │ │Works  │ │        ││     ││      ││       ││       ││      │
└───┬───┘ └───┬───┘ └───┬───┘└──┬──┘└──┬───┘└───┬───┘└───┬───┘└──┬──┘
    │         │         │       │      │       │       │       │
    └─────────┴────┬────┴───────┴──────┴───────┴───────┴───────┘
                   │
                   ▼
            ┌─────────────┐
            │  CONVERSION │
            └──────┬──────┘
                   │
         ┌─────────┼─────────┐
         │         │         │
         ▼         ▼         ▼
    ┌────────┐ ┌────────┐ ┌────────┐
    │Intake  │ │Contact │ │Follow  │
    │Form    │ │Form    │ │@styled │
    │CTA     │ │        │ │withconfetti
    └────────┘ └────────┘ └────────┘
```

---

## 8. Next Steps

1. **Design Mockups** — Create Figma/Canva mockups matching spec
2. **Content Writing** — Finalize copy for all pages
3. **Development** — Build static site on Netlify
4. **Assets** — Collect/gather photography and graphics
5. **Testing** — User testing on mobile/desktop
6. **Launch** — Deploy and configure analytics

---

*Document created for Closet Confetti business planning*
