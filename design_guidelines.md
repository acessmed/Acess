# Acesse Medic Design Guidelines

## Design Approach
**Hybrid Reference + Custom System Approach**
- Primary inspiration: Zocdoc (professional search), Doctolib (calendar scheduling), combined with modern healthcare accessibility standards
- Custom dark theme for reduced eye strain and accessibility focus
- Balance medical professionalism with approachable, human-centered design

## Core Design Principles
1. **Accessibility First**: Large touch targets, clear visual hierarchy, high contrast ratios
2. **Progressive Disclosure**: Show information in digestible steps (questionnaire → professionals → calendar → confirmation)
3. **Trust & Transparency**: Clear professional information, visible availability, straightforward booking process
4. **Calm Professionalism**: Dark, sophisticated palette that reduces anxiety while maintaining medical credibility

---

## Typography System

**Primary Font**: Inter (via Google Fonts CDN)
- **Hero/H1**: 48px (3rem), font-weight 700, letter-spacing -0.02em
- **Section Headings/H2**: 32px (2rem), font-weight 600
- **Subsections/H3**: 24px (1.5rem), font-weight 600
- **Body Text**: 16px (1rem), font-weight 400, line-height 1.6
- **Labels/Small**: 14px (0.875rem), font-weight 500
- **Micro Text**: 12px (0.75rem), font-weight 400

**Hierarchy Colors**:
- Primary headings: #BFC3C1 (silver)
- Body text: rgba(255,255,255,0.92)
- Secondary text: rgba(255,255,255,0.7)
- Disabled/meta: rgba(255,255,255,0.5)

---

## Layout System

**Spacing Scale**: Use Tailwind units consistently
- Primary rhythm: 4, 8, 12, 16, 20, 24, 32 (p-4, p-8, p-12, etc.)
- Section padding: py-20 desktop, py-12 mobile
- Component gaps: gap-4 (cards), gap-6 (major sections), gap-8 (between major blocks)

**Container Strategy**:
- Max-width: 980px (max-w-5xl) for main content
- Full-width: Header and footer span viewport
- Card containers: Contained within max-width with consistent p-6 (mobile) to p-8 (desktop)

**Grid Patterns**:
- Professional cards: grid-cols-1 md:grid-cols-2 gap-4
- Calendar days: grid-cols-7 gap-2 (one week per row)
- Time slots: grid-cols-3 md:grid-cols-4 gap-3

---

## Visual Treatment

**Backgrounds & Surfaces**:
- Page background: Dark gradient from #071b17 to #0c2a24
- Card surfaces: rgba(255,255,255,0.04) with backdrop-filter blur(6px)
- Elevated cards: rgba(255,255,255,0.06) with subtle border rgba(255,255,255,0.08)
- Glass effect: Use backdrop-filter blur(12px) for overlay elements

**Borders & Dividers**:
- Subtle dividers: 1px solid rgba(255,255,255,0.06)
- Interactive borders: 1px solid rgba(191,195,193,0.2)
- Focus states: 2px solid #BFC3C1 with offset ring

**Shadows**:
- Cards: 0 4px 16px rgba(0,0,0,0.3)
- Elevated elements: 0 8px 24px rgba(0,0,0,0.5)
- Logo/important images: 0 6px 20px rgba(0,0,0,0.6)

---

## Component Library

### Navigation Header
- Fixed position with dark background rgba(0,0,0,0.4)
- Logo height: 72px desktop, 56px mobile, rounded-lg corners
- Brand text beside logo with tagline below
- WhatsApp CTA button: Silver background, green text, bold weight, rounded-lg

### Hero/Welcome Section
- **No large hero image** - keep clean, information-focused approach
- Left-aligned heading and description
- Single prominent CTA button
- Minimal visual treatment, focus on clarity

### Form Components
**Input Fields**:
- Full-width with p-3 (12px padding)
- Transparent background with 1px border rgba(255,255,255,0.06)
- Focus state: border becomes rgba(191,195,193,0.4) with subtle glow
- Rounded-lg corners
- White text with placeholder opacity 0.5

**Buttons**:
- Primary: Green (#0F3C2E) background, silver (#BFC3C1) border (2px), silver text, font-weight 700, rounded-xl, py-3 px-6
- Secondary: Transparent background, 1px silver border rgba(191,195,193,0.2), silver text, rounded-lg, py-2.5 px-4
- Disabled: opacity-40
- Icon buttons: Include emoji/icons with 2px gap from text

### Professional Cards
- Flexbox layout with space-between
- Left: Professional name (font-weight 600), specialty below (opacity-85, smaller text)
- Right: Action buttons (WhatsApp + Schedule) in horizontal group with gap-3
- Background: rgba(191,195,193,0.08) (glass effect)
- Padding: p-4, rounded-xl
- Hover state: background becomes rgba(191,195,193,0.12)

### Calendar Component
**Day Buttons**:
- Grid layout showing 14 days, 7 per row
- Each day: Square aspect ratio, centered text
- Available days: Linear gradient background (green #0F3C2E to #0b533f), silver text, bold
- Unavailable: Transparent with subtle border, disabled cursor
- Selected: Add silver border (2px) with slight scale transform
- Label format: "Seg 15/01" (short weekday + date)

**Time Slots**:
- Horizontal flex wrap with gap-3
- Each slot: py-2 px-4, rounded-lg
- Available: Transparent with border
- Selected: Silver background, green text, bold
- Booked: Disabled state with strike-through or "Ocupado" suffix

### Confirmation Section
- Card with success messaging
- Display appointment summary in readable format
- WhatsApp link prominently displayed
- Celebratory but professional tone

### Footer
- Center-aligned, minimal
- Single line of text with copyright and prototype disclaimer
- Padding: py-6
- Text color: rgba(255,255,255,0.5)

---

## Images Section

**Logo Image** (already provided as logo.jpg):
- Placement: Header left side, beside brand text
- Size: 72px height desktop, 56px mobile
- Treatment: Rounded-lg corners, shadow (0 6px 20px rgba(0,0,0,0.6))
- Format: Maintains aspect ratio

**No additional images required** - this application prioritizes functionality and accessibility over decorative imagery. The dark, gradient background provides sufficient visual interest without distraction from the medical scheduling task.

---

## Interaction Patterns

**Progressive Form Flow**:
1. Welcome screen with single CTA
2. Questionnaire expands inline (no modal)
3. Professional list appears below questionnaire
4. Calendar appears when professional selected
5. Confirmation shown with WhatsApp integration

**Accessibility Features**:
- All interactive elements minimum 44x44px touch target
- Text-to-speech buttons use speaker emoji (🔊) with "Ouvir" label
- ARIA labels for calendar and dynamic content regions
- Keyboard navigation support for calendar grid
- Visual focus indicators with 2px offset ring

**Loading & States**:
- Empty states: Helpful text explaining next action
- Loading: Subtle pulse animation on loading elements
- Success: Green check icon with confirmation text
- Error: Inline validation messages below fields

---

## Responsive Behavior

**Breakpoints**:
- Mobile: Base (< 640px)
- Tablet: md (640px+)
- Desktop: lg (1024px+)

**Mobile Adaptations**:
- Stack professional card buttons vertically
- Calendar shows 7 days per row (maintain week view)
- Reduce section padding from py-20 to py-12
- Logo scales from 72px to 56px
- Font sizes reduce by 2-4px for headings