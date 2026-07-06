# Eframe Assets Inventory

Direct asset download from `https://www.eframe.in/` failed in this environment with `ENETUNREACH`. The extractor script is present and will download public assets into `public/eframe-assets/` when network access to the origin is available.

Temporary build fallbacks are included so the template routes can compile and demonstrate the shared navigation and carousel system:

- Logo fallback: `/eframe-assets/eframe-logo-placeholder.svg`
- Hero fallback: `/eframe-assets/eframe-hero-placeholder.svg`
- Expected profile PDF source: `https://www.eframe.in/img/eframe-profile.pdf`
