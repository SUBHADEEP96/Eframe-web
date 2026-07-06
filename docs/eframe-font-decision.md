# Eframe Font Decision

The extraction script records font-family declarations from the public CSS when network access to eframe.in is available. In this environment, direct fetches to eframe.in failed with `ENETUNREACH`, so the project uses a documented modern fallback.

- Body: Inter via `next/font`.
- Display/headings: Manrope via `next/font`.
- Reason: both are modern, readable enterprise fonts suitable for creative technology, dashboards, learning interfaces, and premium agency sections.
