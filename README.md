# 🇮🇳 Chalo Dekhe Bharat! (Explore India) — Flagship Hackathon Platform

[![Next.js](https://img.shields.io/badge/Next.js-14.2_App_Router-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict_Mode-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-Custom_Tokens-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)

**Chalo Dekhe Bharat!** is an interactive, full-stack tourism and digital heritage platform designed to showcase India's rich historical eras, cultural vistas, AI-generated travel itineraries, and landmark mini-games. Built with Next.js 14+ App Router, custom design tokens, Web Speech API narration, end-to-end Zod schema validation, and instant offline fallback capabilities.

---

## 🏆 Judge Quick Start & Testing Guide

To give evaluators the ultimate 10/10 zero-friction demo experience:

### 1. ⚡ Instant Demo Mode (1-Click)
- Click the **`⚡ Instant Demo`** button in the top navigation header or launch it from the welcome tour modal.
- This immediately pre-populates sample data (curated Jaipur travel itinerary, quiz scores, and museum progress) and triggers celebratory particle confetti!

### 2. 🔍 Global Command Palette (`Cmd+K` / `Ctrl+K`)
- Press **`Cmd + K`** (macOS) or **`Ctrl + K`** (Windows/Linux) anywhere on the app to launch the Command Search modal.
- Search for historical eras (e.g. *Mughal Architecture*, *Indus Valley*), gallery photo vistas, or instant quick actions.

### 3. 🏛️ Digital Museum Voice Narration
- Navigate to `/museum` and click the **`🔊 Play Narration`** button on any era wing to test Web Speech API sentence-queueing TTS with Indian English (`en-IN`) voice preference.

---

## 🚀 Key Feature Deliverables

### 1. Landing Page (`/`)
- Signature 8-fold symmetric **`RangoliMotif`** inline SVG with stroke-dashoffset animation.
- Dynamic feature cards showcasing all 4 interactive modules with Peacock Teal hover highlights.

### 2. Digital Museum of India (`/museum`)
- **7 Historical Eras**: Indus Valley, Mauryan & Ashoka, Mughal Architecture, Rajasthani Forts, Colonial Era, Independence Movement, Living Cultural Heritage.
- **CSS Snap-Scroll Wings**: Smooth vertical snap layout with keyboard `PageUp`/`PageDown`/`ArrowUp`/`ArrowDown` support.
- **Hotspot Layer**: Pulsing marigold ring markers with desktop popovers and mobile bottom-sheet overlays.
- **Voice Narration**: Chrome-optimized Web Speech API TTS player with sentence queueing and auto-cancellation on route navigation.

### 3. Interactive Photo Gallery (`/gallery`)
- **BentoGrid Layout**: Asymmetric grid packing 18 curated cultural vistas across 5 category filters (*Landscapes*, *Heritage*, *Culture*, *Festivals*, *Food*).
- **Lightbox Dialog**: Accessible modal with zero-CLS image loading, focus trap, and Wikimedia Commons attribution metadata.

### 4. AI Travel Planner (`/plan`)
- **Server API Route (`/api/plan`)**: Provider-agnostic LLM interface (Anthropic -> OpenAI -> Gemini) with 45s AbortController timeout.
- **Offline Cache Fallback**: Seamless fallback to pre-cached itineraries (*Jaipur*, *Kerala*, *Varanasi*) when API keys are absent.
- **Rich Schedule Display**: Day-by-day accordion schedule, time-slotted activities, food recommendations, and INR currency formatting (`₹ 24,500`).

### 5. Landmark Guess Mini-Game (`/play`)
- **10-Question Timed Quiz**: Zoomed visual landmark crops with 15-second SVG countdown ring (`TimerRing`).
- **Option Hotkeys**: 1–4 keyboard selection, correct/wrong color feedback, and fun fact callouts.
- **Score & Badges**: Results summary displaying accuracy, best scores, earned gold-leaf achievements (*First Steps*, *Heritage Explorer*, *Flawless Yatra*, *Speed Darshan*), and share-to-clipboard.

---

## 🏗️ System Architecture

```mermaid
graph TD
  User[User / Judge] --> SiteNav[SiteNav Header + Cmd+K + Demo Toggle]
  SiteNav --> AppRouter[Next.js 14 App Router]
  
  AppRouter --> Landing[Landing Page /]
  AppRouter --> Museum[Digital Museum /museum]
  AppRouter --> Gallery[Photo Gallery /gallery]
  AppRouter --> Planner[AI Travel Planner /plan]
  AppRouter --> Quiz[Landmark Quiz /play]
  
  Museum --> TTS[Web Speech API TTS Engine]
  Museum --> Hotspots[Hotspot Layer + Bottom Sheet]
  
  Gallery --> BentoGrid[BentoGrid Layout]
  Gallery --> Lightbox[Lightbox Modal + Zero-CLS CommonsImage]
  
  Planner --> ServerAPI[API Route /api/plan]
  ServerAPI --> LLM[LLM Provider: Anthropic / OpenAI / Gemini]
  ServerAPI --> OfflineCache[(Pre-Cached JSON: Jaipur, Kerala, Varanasi)]
  
  Quiz --> Timer[SVG TimerRing requestAnimationFrame]
  Quiz --> Store[(Zustand localStorage: cdb-game-v1)]
```

---

## 💻 Tech Stack Breakdown

- **Framework**: Next.js 14.2 (App Router)
- **Language**: TypeScript (Strict Mode)
- **Styling**: Vanilla CSS + Tailwind CSS (Custom Color Tokens)
- **State Management**: Zustand with `persist` middleware
- **Validation**: Zod (End-to-End Itinerary Schema Validation)
- **Speech Synthesis**: Native Web Speech API (`SpeechSynthesisUtterance`)
- **Iconography & Visuals**: Inline SVG keyframe animations + Wikimedia Commons Curated Manifest

---

## 🔧 Local Development & Build Commands

```bash
# 1. Install dependencies
npm install

# 2. Run data integrity validation
node scripts/validate-data.mjs

# 3. Start local development server
npm run dev

# 4. Execute production build check
npm run build
```

---

## 🎨 Custom Design Palette

| Token | Hex | Role |
|---|---|---|
| `indigoDusk` | `#0D131A` | Deep night sky background |
| `marbleIvory` | `#F8F6F0` | Warm primary text |
| `marigold` | `#FF9F1C` | Festive accent highlight |
| `peacockTeal` | `#2EC4B6` | Secondary interactive focus |
| `sindoorMaroon` | `#9E2A2B` | Heritage accent |
| `goldLeaf` | `#E0A96D` | Premium metallic borders |
