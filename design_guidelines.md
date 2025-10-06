# Design Guidelines: Premium Ride Booking Web App

## Design Approach: Reference-Based (Uber/Ola)
Drawing inspiration from industry leaders Uber, Ola, and Lyft to create a familiar yet polished ride-hailing experience. Focus on trust-building through clean design, clear hierarchy, and smooth interactions.

## Core Design Principles
- **Clarity First**: Every interaction should be obvious and frictionless
- **Speed & Efficiency**: Minimize steps from landing to booking
- **Trust Signals**: Professional imagery, ratings, and real-time updates
- **Premium Feel**: Polished animations, subtle shadows, and refined spacing

## Color Palette

**Light Mode (Primary)**
- Primary: 220 13% 13% (deep charcoal, Uber-inspired)
- Secondary: 142 76% 36% (vibrant green for CTAs and success states)
- Accent: 47 100% 50% (energetic yellow for highlights, used sparingly)
- Background: 0 0% 100% (pure white)
- Surface: 0 0% 98% (light gray for cards)
- Text Primary: 220 13% 13%
- Text Secondary: 0 0% 45%

**Dark Mode (Secondary)**
- Background: 220 13% 9%
- Surface: 220 13% 13%
- Text Primary: 0 0% 98%
- Maintain green/yellow accents with slightly adjusted saturation

## Typography
- **Primary Font**: Inter (Google Fonts) - modern, highly legible
- **Headings**: Font weights 600-700, sizes from text-3xl (hero) to text-lg
- **Body**: Font weight 400-500, text-base (16px) for optimal readability
- **Small Text**: text-sm for labels, captions, secondary info

## Layout System
Use Tailwind spacing units: **2, 3, 4, 6, 8, 12, 16, 20** for consistent rhythm
- Component padding: p-6 to p-8
- Section spacing: py-12 to py-20
- Card gaps: gap-6 to gap-8
- Container: max-w-7xl for main content, max-w-md for booking cards

## Component Library

### Navigation
- Fixed top navbar with backdrop blur effect
- Logo left, navigation center, CTA buttons right
- Mobile: Hamburger menu with slide-in drawer
- Background: bg-white/90 with backdrop-blur-lg

### Hero Section
- Full viewport height (min-h-screen) with gradient overlay
- Background: Subtle animated gradient (220 13% 13% to 220 13% 20%)
- Large image showing city streets with ride-hailing activity at dusk/night
- Centered content with oversized heading (text-5xl to text-6xl)
- Primary CTA (green button) and secondary CTA (outline with blur background)
- Floating search card for quick booking input

### Booking Interface Cards
- Elevated cards with shadow-lg and rounded-2xl
- White background with subtle border
- Location inputs with pin icons, search suggestions dropdown
- Ride type selector: horizontal scrollable cards with vehicle icons
- Price estimate: prominent display with green highlight
- "Confirm Booking" button: full-width, green, rounded-xl

### Map Integration
- Full-width map canvas with overlay controls
- Pickup/dropoff markers with custom pin designs
- Route visualization with animated dashed line
- Driver location: animated pulsing marker
- Bottom sheet overlay for ride details (can slide up/down)

### Feature Cards
- Grid layout: 3 columns on desktop, 1-2 on mobile
- Icon + title + description format
- Icons: Use Heroicons (outline style) at size-12
- Hover: Subtle lift effect with shadow transition

### Driver Profile Display
- Circular avatar with border (size-16 to size-20)
- Name in font-semibold, rating with star icons
- Vehicle info: make, model, plate number in text-sm
- ETA countdown: large, bold, green text
- Contact buttons: call/message icons with touch-friendly size

### Ride History
- List view with card separation
- Each ride: origin → destination with arrow
- Date/time, fare, and ride type
- Subtle divider lines between items
- "View Receipt" link in green

## Images

**Hero Section**: 
Large background image showing busy city intersection at twilight with blurred car lights (motion effect), creating energy and urban sophistication. Use overlay gradient (220 13% 13% with 60% opacity) to ensure text readability.

**Feature Section Images**:
- Professional driver portrait for "Safe Drivers" feature
- Phone showing app interface for "Easy Booking" feature  
- Car interior shot for "Comfortable Rides" feature

**Vehicle Type Cards**:
Side-view vector graphics or photos of different vehicle types (sedan, SUV, luxury) on white/transparent background for ride selection interface.

## Animations (Framer Motion)

Use sparingly for premium feel without distraction:

**Landing Page**
- Hero content: Fade in with slide up (y: 20 to 0), duration 0.6s
- Feature cards: Stagger children with 0.1s delay, fade + slide up
- Scroll-triggered: Fade in sections as they enter viewport

**Booking Flow**
- Location input focus: Subtle scale (1.02) on active field
- Ride type selection: Smooth scale and shadow on hover/select
- Price animation: Count-up number animation when fare updates
- Button press: Scale down (0.98) for tactile feedback

**Map & Tracking**
- Marker drop: Bounce effect on placement
- Route draw: Animate path from start to end (1-2s duration)
- Driver movement: Smooth position transitions every 2-3s
- Pulse effect on active driver marker

**Avoid**: Excessive rotation, complex 3D transforms, distracting background animations

## Responsive Breakpoints
- Mobile: < 768px - Single column, stacked elements, full-width cards
- Tablet: 768px - 1024px - Two columns for features, compact navbar
- Desktop: > 1024px - Full multi-column layouts, side-by-side booking + map

## Interaction States
- Buttons: Solid green primary, white text, hover: darken 5%, active: scale 0.98
- Inputs: Border highlight on focus, green accent color
- Cards: Hover elevation increase, cursor pointer for clickable items
- Links: Green underline on hover, smooth color transition

## Accessibility
- Minimum touch target: 44x44px for all interactive elements
- Maintain WCAG AA contrast ratios (4.5:1 for text)
- Focus indicators: visible green outline on keyboard navigation
- Alt text for all images, ARIA labels for map interactions