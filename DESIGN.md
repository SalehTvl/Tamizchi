# DESIGN.md — TamizChi (تمیزچی) Design System Specification

**Direction:** Modern Iranian Consumer Minimalism (Swiss Clarity + Airy Product Atmosphere)  
**References:** Vitsœ (`vitsoe.com`), Teenage Engineering (`teenage.engineering`), Tapsi (`tapsi.ir` — atmosphere, spacing, titles & surface hierarchy, adapted with rectangular controls)  
**Branch:** `design`  
**Languages:** Persian (`fa`, RTL primary) & English (`en`, LTR secondary)

---

## 1. Brand Vibe & Core Principles

TamizChi feels **modern, effortless, trustworthy, and unmistakably Iranian-consumer-grade**—never like a stiff spreadsheet or an AI-generated SaaS template.

- **Pure white breathing room:** Generous `#FFFFFF` canvas punctuated by soft `#F5F5F5` feature bands and a bold `#000000` black footer.
- **Confident, human titles:** Short, clear, conversational Persian headlines that stand completely on their own—zero tiny uppercase eyebrows, zero `01 /` kickers, zero decorative numbering.
- **Rectangular controls:** Buttons and inputs remain crisp and rectangular (`rounded-[4px]` to `rounded-[5px]`)—never pill-shaped—combining solid **Jet Black (`#111111`)** primary section CTAs with **Signal Orange (`#E8501C`)** header & accent highlights.
- **Tactile card elevation over faint lines:** Interactive feature/service lists use distinct white cards (`#FFFFFF`) resting on `#F5F5F5` bands with subtle clean elevation and `+` / `−` expansion indicators—never weak `divide-y` text rows.

### Hard Rules (Non-Negotiable)
1. **No purple/blue gradients** anywhere (no linear or radial decorative gradients).
2. **No glowing cards** or soft ambient drop shadows (`box-shadow: none`).
3. **No glassmorphism** (`backdrop-filter: blur(...)` is strictly forbidden, including on sticky headers).
4. **No generic 3-column icon-circle grids.**
5. **No emojis as UI icons.** Use minimal geometric indicators (e.g., `6px` squares/dots, index numbers `01`–`04`, or crisp `1.5px` stroke icons only where functionally required).
6. **Sharp geometry:** Grid modules and imagery use `0px` radius; interactive controls (buttons, inputs, tags) use at most `2px` radius (`rounded-[2px]`). Zero `rounded-full` pills except tiny `6px` status dots.
7. **Zero AI-slop eyebrows & decorative numbering:** Never place tiny uppercase kicker labels, decorative dashes, `[ 01 ]` indices, or `۰۱–۰۴` list prefixes above or beside headings. Headings must stand on their own authority.
8. **Strong architectural separation:** Avoid faint single-line `divide-y` lists for interactive cards. Separate cards using clear surface contrast (`#FFFFFF` cards on `#EFEFEB` concrete section bands), crisp `#CECEC7` borders, and high-contrast `#111111` active frames with a `4px` `#D94E1F` Signal Orange edge bar.

---

## 2. Color Tokens (Strict Neutrals + 1 Accent)

### Light Mode (Default — Print Paper & Ink)
| Token | Hex | Role |
| :--- | :--- | :--- |
| `--background` | `#FAFAFA` | Primary page canvas (neutral print paper) |
| `--surface` / `--muted` | `#F1F1EE` | Secondary structural cells, live status blocks, table headers |
| `--card` | `#FFFFFF` | High-contrast white cells / interactive inputs |
| `--border` | `#D8D8D2` | Visible `1px` modular grid hairlines and dividers |
| `--border-strong` | `#111111` | Active focus frames & emphasized button outlines |
| `--foreground` | `#111111` | Primary print-black ink (headings, body, numerals) |
| `--muted-foreground` | `#595954` | Secondary labels, captions, spec keys |
| `--primary` (Accent) | `#D94E1F` | **Single Accent:** International Signal Orange — primary CTA & active dot only |
| `--primary-hover` | `#BF4218` | Primary CTA hover state |
| `--primary-foreground` | `#FFFFFF` | Text on Signal Orange |

### Dark Mode (Optional Toggle — Anodized Matte Graphite)
| Token | Hex | Role |
| :--- | :--- | :--- |
| `--background` | `#121211` | Primary dark canvas |
| `--surface` / `--muted` | `#1A1A18` | Secondary cells |
| `--card` | `#161614` | Elevated flat cells |
| `--border` | `#2E2E2A` | Visible `1px` grid hairlines |
| `--border-strong` | `#EAEAE4` | Active focus frames |
| `--foreground` | `#F5F5F0` | Primary ink |
| `--muted-foreground` | `#9E9E96` | Secondary labels |
| `--primary` (Accent) | `#E85B2A` | Signal Orange adjusted for dark contrast |
| `--primary-hover` | `#F26B3D` | Hover state |
| `--primary-foreground` | `#FFFFFF` | Text on Signal Orange |

### Semantic Status (Restrained, Technical)
- `--success`: `#1F6F4A` / soft `#EAF4EE`
- `--warning`: `#A86408` / soft `#FDF4E6`
- `--destructive`: `#B92B27` / soft `#FBECEB`
- `--info`: `#3E3E3A` / soft `#EFEFED`

---

## 3. Typography & Font Pairing

### Canonical Brand Pairing
- **Display & Headings (FA):** `Peyda` (weights `700`, `800`) — geometric, architectural, tight tracking.
- **Body & UI (FA):** `IRANYekanX` (weights `400`, `500`, `600`) — crisp, neutral, legible at `12px–15px`.
- **Technical Metadata, Codes & Tabular Numerals:** `IBM Plex Mono` (`400`, `500`, `600`) — used for index markers (`[01]`), timestamps, dispatch codes, and English tabular values.
- **Web-Ready Open-Source Fallback (Active by Default):** `Vazirmatn` (`400–800`) + `Inter` (`400–700`) + `IBM Plex Mono` (`400–600`). Local `@font-face` slots for `Peyda` / `IRANYekanX` can be dropped into `public/fonts/` without changing any component CSS.

### Type Scale
| Role | Size | Line Height | Weight | Tracking |
| :--- | :--- | :--- | :--- | :--- |
| Hero H1 (`fa`) | `clamp(2.25rem, 4.4vw, 3.75rem)` | `1.18` | `800` | `-0.02em` |
| Hero H1 (`en`) | `clamp(2.25rem, 4.2vw, 3.6rem)` | `1.06` | `700` | `-0.03em` |
| Section H2 | `clamp(1.5rem, 2.5vw, 2.25rem)` | `1.25` | `700` | `-0.02em` |
| Body Copy | `0.9375rem` (`15px`) | `1.8` (`fa`) / `1.65` (`en`) | `400` | `0` |
| Spec Key / Value | `0.8125rem` (`13px`) | `1.5` | `500` / `600` | `0` |
| Micro / Mono Index | `0.6875rem` (`11px`) | `1.3` | `500` | `0.06em` (`en`) / `0` (`fa`) |
| KPI Figure | `clamp(1.5rem, 2.2vw, 2rem)` | `1.1` | `700` | `-0.02em` (`tabular-nums`) |

---

## 4. Layout & Modular Grid System

- **Max Container:** `max-w-[1440px]` centered with outer `1px` vertical frame lines on `xl+` viewports (`border-x border-[var(--border)]`), reinforcing the Swiss architectural poster frame.
- **Grid Structure:** 12-column responsive CSS Grid (`grid-cols-1 lg:grid-cols-12`) with **zero gaps** between structural modules—separation is achieved strictly via `1px` `--border` lines (`border-b`, `border-s`, `divide-y`).
- **Spacing Rhythm:** Base `4px` unit. Module internal padding scales cleanly: `p-6 sm:p-8 lg:p-10 xl:p-12`.
- **Sticky Navigation:** Solid `#FAFAFA` background (no blur, no transparency), `h-16`, `border-b border-[var(--border)]`.

---

## 5. Component Specifications

### Navigation Header
- Solid `--background` bar with `1px` bottom border.
- **Start (Right in RTL):** Brand wordmark `تمیزچی` + monospace index `[ 01 ]` (no ornamental badge).
- **Center:** Single-row links separated by subtle vertical hairlines (`|`), active item marked with bold `--foreground` and a `2px` bottom indicator in `--primary`.
- **End (Left in RTL):** Compact `--surface` live operational telemetry block (`اعزام فعال • تهران` with `6px` `--primary` dot + service hours `۰۷:۰۰ – ۲۳:۰۰`), plus compact language/theme toggles and primary CTA when scrolled.

### Buttons
- Sharp `rounded-[2px]`, zero shadows, optical vertical centering (`leading-none`).
- **Primary:** Solid `#D94E1F` (`--primary`), white text, hover `#BF4218`.
- **Outline:** Transparent or `--card`, `1px` `--border`, hover border `--foreground`.
- **Subtle:** `--surface` fill, `--foreground` ink.

### Spec-Sheet Table
- Full-width rows separated by `1px` `--border` bottom rules (`divide-y divide-[var(--border)]`).
- Key on the start side in `--muted-foreground`; value on the end side in `--foreground` `font-semibold tabular-nums`.
- Zero card borders around individual rows; zero background alternating stripes.

### Photography Art Direction
- High-key, neutral daylight or overhead studio lighting.
- Full-bleed inside its assigned grid cell (`rounded-none`, `object-cover`).
- Crisp, uncluttered compositions showing textiles, linen textures, or precision equipment—never heavy dark overlays or floating text over photos.
