# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Recruiters and hiring managers** for social media and marketing roles, on phones (tapped from LinkedIn or email) and on laptops (comparing candidates) in equal measure. They want to know fast who she is, what she has made, and how to reach her.
- **Café owners and event hosts** looking for a live singer, and people who simply enjoy her work.

## Product Purpose

The personal portfolio of Jasmine Kaur, a New Delhi social media and content creator who also sings live and draws. Its job is to win her a social media / marketing role by proving her marketing instinct through real work, not claims. Success: a recruiter leaves knowing her reach, the brands she has handled, and how to contact her or download her résumé.

The site has two surfaces:
- **The main site (`/`)**: an immersive picnic-tablecloth experience with 3D props, a scrolling path across the cloth, and playful interactions.
- **The plain version (`/plain`)**: the fast, professional route for recruiters. Confirmed job: a *condensed portfolio*: the 30-second scan (who she is, best proof, contact, résumé) plus previews of her reels, sketches and singing. It must not feel too playful, disconnected from the main site, like a generic template, or too long.

## Positioning

A creator who has already reached millions on her own (one reel at 8M views) and handled social media for real fashion brands, with a day-job background in listening to customers and coaching communication, plus a creative life (live singing, sketching) that shows in her content.

## Operating Context

Recruiters arrive from LinkedIn, email or her résumé link, usually skimming. The main site links to the plain version from a fixed "Plain version" button; the plain version links back.

## Capabilities and Constraints

- Next.js (App Router) + Tailwind v4 + TypeScript; Framer Motion; React Three Fiber on the main site only.
- All content lives in `src/content/site.ts`; both surfaces read from it.
- Instagram posts and profiles are shown with Instagram's own embeds; like and comment counts on brand reels must stay hidden.
- Her phone number is deliberately not published.

## Brand Commitments

- Name: Jasmine Kaur. Instagram: @jas_is_meann. LinkedIn: linkedin.com/in/jasmine-kaur-025b5b209.
- Voice: warm, first person, plain and confident; light Hinglish touches are welcome.
- Favicon: a cartoon portrait (`src/app/icon.png`).
- The main site's picnic world (red gingham, cream paper, postage stamps) is the established identity.

## Evidence on Hand

- Reach: one reel with 8M views, 780K likes, 3.1K comments (`https://www.instagram.com/reel/C-FD8ezRLXd/`).
- Brands: Queens n Dolls (Delhi fashion label, 2026; three reels/posts linked), Dope Chique (streetwear, 82.5K Instagram community, 2025; profile only, no specific posts).
- Corporate: iQor Quality Analyst (Jul 2022–now), Ienergizer Collections Executive (Oct 2021–May 2022).
- Education: BA History & Political Science (Hansraj College, DU, pursuing); Korean and Mandarin courses; Class XII 87.6%, Class X 86%.
- Seven languages.
- Photos (`public/media/photos/`), 11 sketches (`public/media/sketches/`), five live audio recordings from Chords & Coffee (`public/media/stage/`, song titles are invented placeholders), one-page résumé PDF (`public/media/jasmine-kaur-resume.pdf`).
- One testimonial: the owner of Chords & Coffee. No other testimonials exist; do not invent any.

## Product Principles

1. Proof over claims: lead with real reach and real brands.
2. Recruiters' time is short: the essentials must be reachable in seconds on any screen.
3. Personality, not gimmicks: her creative side shows through real work, not decoration.
4. One person, two moods: the plain version is the calm sibling of the picnic site, not a stranger.
