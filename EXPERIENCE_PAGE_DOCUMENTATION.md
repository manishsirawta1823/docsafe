# DocSafe Experience Page Documentation

## Overview

A dedicated full-screen 3D storytelling experience that visualizes DocSafe's privacy-first document processing workflow. This page is designed to build trust and explain the platform's core value proposition through immersive scroll-based animations.

## Route

```
/experience
```

## Purpose

This page is a **BRAND + TRUST visualization**, not a functional tool page. It serves to:

1. Explain DocSafe's 4-step privacy process visually
2. Build user confidence in the platform's security
3. Create a memorable, premium brand experience
4. Differentiate from competitors through interactive storytelling

## Architecture

### File Structure

```
src/
├── app/
│   └── experience/
│       └── page.tsx                    # Main route page
└── components/
    ├── ExperienceScene.tsx             # Canvas container & device detection
    ├── ExperienceContent.tsx           # 3D scene with 4 animated elements
    └── ExperienceFallback.tsx          # SVG fallback for mobile/low-end devices
```

### Component Hierarchy

```
ExperiencePage (page.tsx)
├── Navigation (Home link + Scroll hint)
├── ExperienceScene
│   ├── Canvas (Three.js)
│   │   └── ExperienceContent
│   │       ├── Document (Scene 1-4)
│   │       ├── Shield (Scene 2)
│   │       ├── DownloadArrow (Scene 3)
│   │       └── DeleteTimer (Scene 4)
│   └── ExperienceFallback (if mobile/reduced-motion)
└── Text Overlays (4 sections)
```

## The 4 Scenes

### Scene 1: Upload

**Scroll Position:** 0-100vh

**3D Animation:**

- Document enters from below (y: -10 → 0)
- Gentle rotation (y: 0 → π/5)
- Floating motion via useFrame

**Visual Message:** "Upload your document securely"

**Purpose:** Show the entry point of the user's journey

---

### Scene 2: Processing

**Scroll Position:** 100-200vh

**3D Animation:**

- Document moves to processing position (x: 0 → -2, z: 0 → -2)
- Shield icon appears with back.out easing
- Shield rotates gently
- Document rotates (y: π/5 → π/2)

**Visual Message:** "Processed automatically. No human access."

**Purpose:** Emphasize automated processing and security

---

### Scene 3: Download

**Scroll Position:** 200-300vh

**3D Animation:**

- Document exits system (x: -2 → 2, z: -2 → 1)
- Shield disappears
- Download arrow appears from above
- Document rotates (y: π/2 → 4π/5)

**Visual Message:** "Download your file once"

**Purpose:** Show one-directional flow (no storage)

---

### Scene 4: Auto Delete

**Scroll Position:** 300-400vh

**3D Animation:**

- Document scales down (1 → 0.1)
- Document fades (opacity: 1 → 0)
- Document rises (y: 0 → 5)
- Timer appears with dissolving particles
- Timer rotates continuously

**Visual Message:** "Files are permanently deleted after minutes"

**Purpose:** Reinforce privacy commitment and data deletion

## Technical Implementation

### GSAP ScrollTrigger Configuration

All animations use `scrub: 1` for smooth scroll-synced motion:

```typescript
scrollTrigger: {
  trigger: '#scene-upload',
  start: 'top center',
  end: 'center center',
  scrub: 1,
}
```

**Benefits:**

- Animations are 1:1 with scroll position
- No performance overhead from running timelines
- User has complete control over playback speed

### 3D Objects & Materials

**Document:**

- RoundedBox (2 × 2.8 × 0.1)
- White MeshStandardMaterial
- Paper lines (blue accent rectangles)

**Shield:**

- Sphere with ellipsoid scaling (1, 1.2, 0.3)
- Blue transparent material
- Lock icon (RoundedBox + Torus)

**Download Arrow:**

- RoundedBox shaft + Cone head
- Green color (#10b981)

**Delete Timer:**

- Torus ring (clock)
- Line elements (clock hands)
- 50 floating particles (Points)

### Device Detection & Fallback

**3D Scene Disabled For:**

- Mobile devices (iPhone, iPad, Android)
- Users with `prefers-reduced-motion`
- Low-power devices (< 4 CPU cores)

**Fallback Experience:**

- Static SVG illustrations
- Intersection Observer for fade-in
- Same text overlays
- Maintains brand message

### Performance Optimizations

1. **Lazy Initialization:** useState callback for device detection
2. **Seeded Random:** Deterministic particle positions (React 19 compatible)
3. **Canvas Config:**
   - `powerPreference: 'high-performance'`
   - `dpr: [1, 2]` (limit pixel density)
   - `antialias: true` (visual quality)
4. **Cleanup:** All ScrollTrigger instances killed on unmount

### Accessibility Features

✅ **HTML Text Overlays** - Not inside Canvas  
✅ **Keyboard Navigation** - Standard scroll works  
✅ **No Scroll Hijacking** - User controls scroll speed  
✅ **Reduced Motion Support** - Falls back to static SVG  
✅ **Semantic HTML** - Section tags with meaningful IDs

## SEO Configuration

```tsx
export const metadata: Metadata = {
  title: 'Experience DocSafe | Privacy-First Document Processing',
  description: 'Discover how DocSafe protects your documents...',
  robots: 'noindex, nofollow', // ← Critical
};
```

**Why noindex?**

- This page doesn't target search keywords
- Prevents competition with tool pages
- Focuses on brand experience for existing visitors

## Animation Timing

| Scene      | Duration | Easing       | Scrub |
| ---------- | -------- | ------------ | ----- |
| Upload     | 1.5s     | power2.out   | 1     |
| Processing | 1s       | power2.inOut | 1     |
| Download   | 1s       | power2.inOut | 1     |
| Delete     | 1s       | power2.in    | 1     |

All animations are **scroll-driven**, so duration is relative to scroll distance.

## Color Palette

- **Upload:** Blue (#3b82f6, #60a5fa) - Trust, security
- **Processing:** Blue (#3b82f6) - Technology, automation
- **Download:** Green (#10b981) - Success, completion
- **Delete:** Red (#ef4444) - Urgency, finality

## User Flow

1. **Land on page** → See "Scroll to explore" hint
2. **Scroll down** → Document animates through scenes
3. **Read overlays** → Understand 4-step process
4. **Reach end** → Clear understanding of privacy commitment
5. **Click "Home"** → Return to main site with trust established

## Deployment Checklist

- [x] 3D scene renders on desktop
- [x] Fallback works on mobile
- [x] ScrollTrigger animations smooth
- [x] Text overlays readable
- [x] Navigation functional
- [x] Performance optimized
- [x] Accessibility tested
- [x] SEO configured (noindex)

## Testing Recommendations

### Desktop (Chrome/Firefox/Safari)

- Scroll through all 4 scenes
- Verify animations sync with scroll
- Check for smooth frame rates (>30 FPS)
- Test "Home" button navigation

### Mobile (iOS/Android)

- Verify SVG fallback loads
- Check text readability
- Test scroll performance
- Confirm no 3D canvas renders

### Accessibility

- Test with keyboard only
- Enable reduced motion
- Use screen reader
- Check contrast ratios

## Future Enhancements (Optional)

1. **Audio:** Subtle sound effects per scene
2. **Interactions:** Click document to trigger bonus animation
3. **Analytics:** Track scroll completion rate
4. **Variations:** A/B test different color palettes
5. **Mobile 3D:** Lighter 3D version for high-end phones

## Maintenance Notes

- GSAP cleanup handles itself via `return () => ScrollTrigger.getAll().forEach(trigger => trigger.kill())`
- Three.js objects are automatically disposed by React Three Fiber
- No manual canvas cleanup required
- TypeScript ensures type safety across all components

## Expected User Sentiment

> "I understand how DocSafe works. I trust this platform with my documents."

This page achieves its goal when users finish scrolling with:

- **Clarity:** They understand the 4-step process
- **Trust:** They feel confident about privacy
- **Memorability:** The experience stays with them

---

## Quick Start

```bash
# Already implemented - just visit:
http://localhost:3000/experience

# Or in production:
https://docsafe.com/experience
```

The page is self-contained and doesn't require additional setup beyond the existing Next.js + Three.js dependencies.
