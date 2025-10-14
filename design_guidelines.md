# Techethix Design Guidelines

## Design Approach: Reference-Based Modern Tech Startup

**Primary References**: Linear (for clean UI and smooth animations), Stripe (for professional credibility), Vercel (for modern tech aesthetic)

**Core Design Principles**:
- Animation-first experience with purposeful motion
- Professional credibility balanced with startup energy
- Ethical tech positioning through clean, trustworthy design
- Bold visual impact without sacrificing usability

---

## Color Palette

### Primary Colors
- **Deep Blue**: 220 85% 15% (trust, technology, primary backgrounds)
- **Electric Teal**: 180 85% 55% (innovation, CTAs, accents)
- **White**: 0 0% 100% (text, cards, contrast)
- **Soft Gray**: 220 10% 95% (backgrounds, subtle elements)

### Supporting Colors
- **Dark Slate**: 220 40% 10% (deep backgrounds, footer)
- **Teal Glow**: 180 100% 60% (highlights, hover states)
- **Light Blue**: 200 70% 90% (subtle backgrounds)

**Dark Mode**: Primary interface uses deep blue to dark slate backgrounds with teal accents and white text

---

## Typography

**Font Stack**: 
- Primary: 'Inter' or 'Satoshi' (modern, professional)
- Headings: 'Space Grotesk' or 'Cal Sans' (bold, distinctive)

**Hierarchy**:
- Hero Headline: 3.5rem (56px) font-bold tracking-tight
- Section Headers: 2.5rem (40px) font-bold
- Subsections: 1.5rem (24px) font-semibold
- Body Text: 1rem (16px) font-normal, 1.6 line-height
- Small Text: 0.875rem (14px) font-medium

---

## Layout System

**Spacing Primitives**: Tailwind units of 4, 8, 12, 16, 20, 24, 32
- Section padding: py-20 to py-32 (desktop), py-12 to py-16 (mobile)
- Card spacing: p-8 to p-12
- Element gaps: gap-8 to gap-12

**Grid System**:
- Container: max-w-7xl mx-auto px-6
- Services Grid: grid-cols-1 md:grid-cols-2 lg:grid-cols-4
- Team Grid: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Portfolio: Horizontal scroll carousel on mobile, 3D cards on desktop

---

## Component Library

### 1. Hero Section (100vh)
- Animated particle effect background (deep blue to dark slate gradient)
- Large centered headline with gradient text effect (blue to teal)
- Subtitle below headline
- Prominent CTA button with teal background and glow effect
- Floating geometric shapes or code wave animations

### 2. Vision & Team Section
- Two-column layout: Vision text (left) + Team cards (right) on desktop
- Team cards: Hover-reveal animations showing role/description
- Card design: Soft gray background, rounded corners, subtle shadow
- Profile images with teal border on hover
- Stagger animation on scroll

### 3. Services Section
- 4-column grid of floating 3D cards
- Each card: Animated icon, service title, description, hover lift effect
- Subtle gradient backgrounds on cards
- Optional pricing table below cards (3-column comparison)
- Icons from Heroicons or Lucide

### 4. About Us Section
- Full-width layout with timeline animation
- Story text on left, visual timeline on right
- Timeline dots with teal accent, connecting lines
- Fade-in animations as user scrolls

### 5. Portfolio Section
- 3D perspective carousel cards
- Each card: Project image, tech stack badges, hover overlay with details
- Testimonials slider below with quote cards
- Navigation dots in teal

### 6. Contact Section
- Two-column: Form (left) + Info/Map (right)
- Form fields: Soft gray background, teal focus rings
- Submit button: Teal with hover glow
- Social icons with hover animations
- Optional embedded map with custom teal marker

### 7. Footer
- Dark slate background
- Three columns: Quick links, Social links, Copyright/Slogan
- Minimal height (py-12)
- Subtle divider line above

---

## Animations & Interactions

**Scroll Animations** (Framer Motion):
- Fade-in + slide-up for section reveals
- Stagger children animations for grids/lists
- Parallax effects for hero background
- Smooth scroll behavior between sections

**Micro-interactions**:
- Button hover: Scale 1.05 + glow effect
- Card hover: Lift (translateY -8px) + shadow increase
- Icon hover: Rotate or bounce
- Form focus: Teal ring with scale 1.02

**Performance**: Use `will-change` sparingly, prefer transforms over position changes

---

## Images

**Hero Section**: 
- Large background image showing modern tech workspace or abstract digital pattern
- Applied with overlay gradient (deep blue 60% opacity) for text readability
- Particle effect or geometric shapes layered on top

**Team Section**:
- Professional headshot photos for each team member
- Consistent aspect ratio (1:1 square or 4:5 portrait)
- Placed within cards with teal border accent

**Portfolio Section**:
- Project screenshots or mockups within 3D card frames
- Landscape orientation (16:9 or 3:2)
- High-quality, modern interface designs

**About Section**:
- Optional: Office photo, team collaboration image, or brand values visualization
- Supporting the origin story narrative

---

## Responsive Behavior

**Breakpoints**:
- Mobile: < 768px (single column, stacked layouts)
- Tablet: 768px - 1024px (2-column grids)
- Desktop: > 1024px (full multi-column layouts)

**Mobile Adaptations**:
- Hero text size reduces to 2rem
- Horizontal scroll for portfolio carousel
- Hamburger menu if needed
- Touch-friendly button sizes (min 44px)
- Simplified animations (reduced motion preference)

---

## Accessibility

- WCAG AA contrast ratios maintained
- Focus indicators: Teal ring (ring-2 ring-teal-500)
- Semantic HTML structure
- Alt text for all images
- Reduced motion media queries for animations
- Keyboard navigation support for carousel