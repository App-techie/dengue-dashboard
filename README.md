# Dengue Early Warning System

A static 3D HTML + CSS + JavaScript dashboard hosted free on GitHub Pages. It combines **mosquito buzz counts** from an ESP32 sensor box with **daily fever medicine sales** from local medical shops.

**Live site:** https://app-techie.github.io/dengue-dashboard/

## Highlights
- **3D Chennai Risk Map:** Built with MapLibre GL JS (CARTO Dark Matter) and deck.gl glowing 3D columns. Column height reflects buzz count; color reflects risk level, with slow pulse rings on High Risk wards.
- **Accessible Dark Glass Design:** WCAG AA contrast, 16px base font, keyboard navigation with focus outlines, screen-reader risk summary, `prefers-reduced-motion` support, and automatic fallback if WebGL is unavailable.
- **Live + Demo Transparency:** Ward 1 (Koyambedu) pulls live data from ThingSpeak channel `3627947`. Wards 2–6 use clearly labeled Demo data.
- **Medical Shop Portal (`shop.html`):** Shop owners submit daily fever medicine sales to ThingSpeak Field 5 using a Write API Key stored only in `localStorage`.

## Risk Rule
A signal is **high** when it is more than **1.5×** that ward's baseline value.
- **Low (Green):** Both buzz count and medicine sales are normal.
- **Medium (Amber):** Only one signal is high.
- **High (Red):** Both buzz count and medicine sales are high.
