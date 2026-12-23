# Dengue Early Warning Dashboard

A static HTML + CSS + JavaScript dashboard (hosted on GitHub Pages) that combines **mosquito buzz counts** from an ESP32 listening box with **daily fever medicine sales** reported by local medical shops.

**Live demo:** https://app-techie.github.io/dengue-dashboard/

## How It Works
- **ThingSpeak Channel (`3627947`)** stores live sensor and shop data:
  - Field 1: Buzz count
  - Field 2: Temperature (°C)
  - Field 3: Humidity (%)
  - Field 4: Rain (%)
  - Field 5: Medicine sales (fever medicine count)
- **`index.html`**: Shows a Chennai map with 6 wards (Ward 1 is live from ThingSpeak; Wards 2–6 use sample data), live cards, and a Chart.js line graph of the last 50 readings. Auto-refreshes every 20 seconds.
- **`shop.html`**: Lets medical shop owners submit daily fever medicine sales directly to ThingSpeak Field 5. The Write API Key is saved only in the browser (`localStorage`), never in the public code.

## Risk Rule
A signal is considered **high** when it is more than **1.5×** that ward's normal baseline value.

- **GREEN**: Buzz normal AND medicine sales normal
- **YELLOW**: Buzz high OR medicine sales high (only one signal)
- **RED**: Buzz high AND medicine sales high (both signals agree)
