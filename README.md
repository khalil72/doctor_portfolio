# Doctor Profile UI — Next.js 16 + Material UI

Black & white theme, animated, MUI-based doctor profile page. Ye pura ready-to-run Next.js 16 project hai (zip ke andar).

## Setup

1. Zip extract karo aur folder me jao:

```bash
cd doctor-profile
```

2. Dependencies install karo:

```bash
npm install
```

3. Dev server run karo:

```bash
npm run dev
```

4. Browser me kholo: `http://localhost:3000`

## Project structure

```
doctor-profile/
├── app/
│   ├── layout.tsx      # MUI ThemeProvider + Google Fonts
│   ├── page.tsx        # renders <DoctorProfile />
│   └── globals.css     # baseline styles + reduced-motion support
├── components/
│   ├── DoctorProfile.tsx  # main page — all sections + dummy data
│   └── PulseDivider.tsx   # signature animated ECG divider
├── theme/
│   └── theme.ts        # monochrome MUI theme
├── package.json
├── tsconfig.json
└── next.config.js
```

## Design notes

- **Palette**: pure ink black (`#0A0A0A`), off-white paper (`#FAFAFA`), hairline gray (`#E4E4E4`), steel gray text (`#6B6B6B`) — strict monochrome, koi color accent nahi.
- **Typography**: Fraunces (serif) doctor ka naam/headings ke liye, Inter body text ke liye, IBM Plex Mono stats/numbers ke liye (clinical/data feel dene ke liye).
- **Signature element**: ECG/pulse-line divider (`PulseDivider.tsx`) jo scroll par khud draw hota hai — sections ke beech generic `<hr>` ki jagah.
- **Animations**: hero fade/slide-in, floating avatar, animated "available" pulse dot, count-up stats, hover-lift on schedule chips and review cards, scroll-reveal on every section.
- **Dummy photo**: `randomuser.me` se placeholder image use hui hai (grayscale filter laga hai taake B&W theme match kare) — apni asli doctor photo se replace kar sakte ho `DOCTOR.photo` field me.

Sab data `components/DoctorProfile.tsx` ke top par `DOCTOR`, `STATS`, `TIMELINE`, `SCHEDULE`, `REVIEWS` constants me hai — wahi edit karke apna real content daal sakte ho.
