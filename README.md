# Bangkok 10-District Marathon — Route & Traffic Optimization Prototype

An interactive spatial and operational prototype exploring how an international-standard city marathon (**10K / 21.1K / 42.2K**) can traverse **10 inner districts of Bangkok** while minimizing surface road closures and protecting critical urban operations.

🔗 **Live Interactive Prototype:** [https://ekapon.github.io/bangkok-10-run/](https://ekapon.github.io/bangkok-10-run/)

---

## Project Context & Problem Statement

Using AI to generate map code is straightforward; making a route viable under real-world urban constraints is the actual challenge. This project started as a conceptual exercise in **constraint-driven solution design**—translating competing requirements from runners, race certifiers, traffic police, and local communities into a single visual alignment tool.

### Core Design Constraints
* **Geographic Coverage:** Connect 10 contiguous inner Bangkok districts across both banks of the Chao Phraya River while showcasing iconic cultural landmarks.
* **International Certification Readiness:** Geodesic route measurements account for the World Athletics / AIMS **+0.1% Short Course Prevention Factor (SCPF)** across Mini (10K), Half (21.1K), and Full Marathon (42.2K) loops.
* **Shared Trunk Traffic Optimization:** Maximize corridor overlap across all race categories so ground-level roads can reopen on a staggered, rolling schedule before morning peak traffic.
* **Zero Disruption to Critical Zones:** Preserve 24/7 hospital emergency access and avoid early-morning wholesale freight bottlenecks.

---

## Key Design Iterations (v1.0 → v2.0)

| Operational Risk Identified in v1.0 | Constraint-Driven Resolution in v2.0 |
| :--- | :--- |
| **Hospital Emergency Access:** Initial Thonburi route passed directly in front of Siriraj Hospital on narrow roads. | Rerouted onto wide divided arterials (Intharaphithak & Charansanitwong Roads) and utilized the underpass beneath Arun Amarin Overpass, keeping 24/7 ambulance corridors completely unobstructed. |
| **Early-Morning Freight Bottleneck:** Route along Krung Kasem Road conflicted with 03:00–05:00 AM wholesale truck operations at Bo Bae Market. | Bypassed Krung Kasem Road entirely (0 m overlap), shifting the corridor >1.1 km away via Phitsanulok, Rama VI, Rong Mueang, and Maha Phruettharam Roads. |
| **42.2K Surface Traffic Footprint:** Extending a full marathon across inner-city intersections would paralyze morning traffic. | Adopted a 100% shared surface trunk with the Half Marathon, placing the second 21.1 km segment onto the Borommaratchachonnani Elevated Highway while keeping ground-level lanes beneath 100% open. |

---

## Interactive Features

* **Zero-Key Satellite & Hybrid Views:** Switch seamlessly between Hybrid Satellite (Esri World Imagery + Transportation + CartoDB Labels), Pure Satellite, and OpenStreetMap.
* **Multi-Distance Overlap Comparison:** View individual race categories or inspect concentric multi-band polylines simultaneously to evaluate shared road closures and split points.
* **Operational Briefing Presets:** One-click zoom controls highlighting the **Siriraj Hospital ER Bypass** and **Bo Bae Market Buffer Zone**, complete with ambulance corridor overlays and water/energy gel stations.
* **Real-Time Pack Simulation:** Adjustable playback (`1x`, `2x`, `4x`) illustrating staggered wave starts and route clearance progression.
* **Multilingual Stakeholder Interface:** Instant UI switching across **Thai (`ไทย`)**, **English (`EN`)**, **Chinese (`中文`)**, and **Japanese (`日本語`)**.

---

## Repository layout

Static, zero-build layout tuned for GitHub Pages and local file review:

```text
bangkok-10-run/
├── index.html          # Current prototype (v2.0.4) — open this locally or on Pages
├── README.md           # Project context, constraints, and run instructions
├── record-demo.mjs     # Optional: scripted UI walkthrough + screen recording (Playwright)
├── record-demo.spec.js # Same flow via `npx playwright test`
├── package.json        # Dev-only; main app still needs no build
├── .nojekyll           # Lets GitHub Pages serve the site without Jekyll processing
├── versions/           # Optional frozen HTML snapshots before the next major iteration
└── .gitignore
```

**Deploying to GitHub Pages:** push `main`, then in the repo go to **Settings → Pages → Build and deployment**, choose **Deploy from a branch**, branch **`main`**, folder **`/ (root)`**. The live URL should match the link above.

---

## Tech Stack & Running Locally

Built intentionally as a lightweight, zero-dependency static file for instant sharing and stakeholder review:
* **Frontend:** Vanilla HTML5, CSS3, and JavaScript (single `index.html` architecture)
* **Mapping Engine:** [Leaflet.js](https://leafletjs.com/) with client-side geodesic distance calculation
* **Map Tiles:** Free public tile services (Esri, CartoDB, OpenStreetMap) — **no API keys or build steps required**

To run locally, simply clone this repository and open `index.html` in any modern web browser.

### Optional: record a stakeholder demo (Playwright)

For a repeatable screen capture (1280×720, Chromium), install dev dependencies and run the script. **Recorded `.webm` files stay local** (`recordings/` is gitignored).

```bash
npm install
npm run record-demo
ls -lt recordings/*.webm
```

---

## Disclaimer & Feedback

This repository is an **independent conceptual prototype** created for learning and rapid-prototyping exploration. It is not affiliated with any official marathon event or municipal agency. 

Since this was designed from an outsider's perspective, there are undoubtedly practical blind spots on the ground—feedback and suggestions from runners, urban planners, and event operations professionals are always welcome.