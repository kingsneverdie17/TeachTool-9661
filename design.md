# Design Direction — Roblox Studio Навчальний план

## Inspiration
Colorful, playful kids-app aesthetic (AlphaPod style): vivid block colors, rounded shapes, fun illustrations, energetic layout. Adapted for Roblox theme.

## Color Palette
- Background: `#0D1117` (dark space-like)
- Stage 1 (Prototype): `#FF6B35` — orange
- Stage 2 (Scripting): `#4ECDC4` — teal
- Stage 3 (Advanced): `#A855F7` — purple
- Stage 4 (Polish): `#F59E0B` — gold
- Accent green: `#00D084`
- Card bg: `#161B22`
- Border subtle: `#30363D`
- Text primary: `#F0F6FC`
- Text muted: `#8B949E`

## Typography
- Display font: `Fredoka One` (Google Fonts) — chunky, playful, kid-friendly
- Body font: `Nunito` (Google Fonts) — rounded, friendly, readable for kids
- Title sizes: 64px hero, 36px section, 24px card title, 16px body

## Layout
- Hero section: big chunky title, animated Roblox-style character (emoji/CSS art), stage overview pills
- Stages as colored tabs/pills at top
- Lesson cards in grid (3 columns desktop, 1 mobile)
- Each card: lesson number badge, title, tech stack tags
- Hover: card lifts with color glow matching stage color
- Filter bar: click stage to filter lessons
- Progress bar cosmetic decoration

## Motion
- Staggered card reveal on scroll (CSS animation)
- Tab switching with smooth fade
- Card hover: translateY(-4px) + box-shadow glow

## Special Elements
- Stage banners: big colored hero banner per stage with icon + description
- Lesson number: circular badge with stage color
- Tech tags: pill badges (Lua method names)
- "Difficulty stars" decorative per lesson
