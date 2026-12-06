# Vayu Sethu AI — Environmental Intelligence Companion

**Vayu Sethu AI** is a full-stack air quality monitoring, clean-air route navigation, health readiness, and AI guidance platform designed to turn real-time environmental telemetry into simple, everyday decisions for Bengaluru.

It fuses live **CPCB / KSPCB ground monitoring stations** (via WAQI) with **Open-Meteo CAMS** hyperlocal air quality and weather forecasts, paired with **OSRM** road routing, **SQLite** persistence, and a **Google Gemini** conversational companion.

---

##  Key Features

### 1. 🌤️ Home — Atmospheric Overview
- **Weather-Reactive Backdrop**: Dynamically adapts to live local conditions (`Clear`, `Cloudy`, `Rain`, `Mist`, `Night`) while keeping weather and AQI clearly separated.
- **Plain-English AQI Guidance**: Instant CPCB National AQI status with optional expandable pollutant breakdowns.
- **Saved Places & Personalization**: Switch locations effortlessly, adjust text scale, try Demo scenarios, or take the 8-step interactive **Vayu Guide** tour.

### 2. 🧭 Explore — Places & Live Monitors
- **Local Place Discovery**: Search parks, lakes, walking trails, and neighborhoods using real geocoding and hand off any spot directly to **Routes**.
- **Live Monitoring Stations Map**: Interactive Leaflet map displaying nearby CPCB/KSPCB physical stations alongside citizen **Sky Camera AI** observations.

### 3. 🗺️ Routes — Clean-Air Route Navigator
- **Multi-Corridor Comparison**: Compares **Cleaner**, **Balanced**, and **Fastest** road corridors using OpenStreetMap (**OSRM**) with live pollution exposure and inhaled-dose estimates.
- **Smart Location Autocomplete**: Powered by Nominatim + Photon (with optional Google Places support).

### 4. 💚 Health Advisor & 24h Forecast
- **Activity-Specific Readiness**: Tailored plain-English verdicts for Walking, Jogging, Running, Cycling, Commuting, Travel, Outdoor activities, or custom activities — with a Sensitive Breathing mode.
- **Find Best Time to Go**: Compares location-specific forecast time slots to recommend the cleanest window.
- **Interactive Q&A Outing Checklist**: Horizontal question-based pre-outing check-in (e.g., *"Did you take your water bottle?"*, *"Did you apply sunscreen?"*, *"Is an umbrella in your bag?"*) with tactile response options, live readiness progress bar, one-click quick-add chips, custom questions, and one-click conversion to **Smart Alerts**.
- **24h Forecast & Exposure History**: Visual hourly trend charts (Recharts) and personal exposure tracking.

### 5. 🔔 Smart Alerts & Reminders
- **Unified Outing Checklists**: Protects personal checklist items while letting you review optional AI-recommended preparation items.
- **Persistent Alarms**: Backed by SQLite (`data/vayusethu.db`) with browser notifications and audible in-app alarm triggers.

### 6. 🤖 Vayu AI Copilot
- **Context-Aware Conversational Assistant**: Dedicated chat screen and floating assistant powered by **Google Gemini**, grounded in live AQI, weather, and your selected location.

---

## 🛠️ Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 19, TypeScript, Vite 8, Tailwind CSS, Leaflet, Recharts, Lucide Icons |
| **Backend** | Node.js, Express 5, SQLite (`node:sqlite`) |
| **External APIs** | WAQI (CPCB/KSPCB stations), Open-Meteo Air Quality & Weather, OSRM, OpenStreetMap Nominatim & Photon, Google Places (optional), Google Gemini API |
| **Tooling** | TypeScript (`tsc`), Oxlint, PostCSS |

---

## 📁 Project Structure

```text
Vayu-Sethu-AI/
├── public/                 # Static assets, service worker & alarm worker
├── scripts/
│   └── dev.mjs             # Runs backend API (port 3001) + Vite frontend together
├── server/
│   ├── index.js            # Standalone Express server entry point
│   ├── app.js              # API route registration
│   ├── airQuality.js       # WAQI + Open-Meteo telemetry fusion & caching
│   ├── routing.js          # OSRM route scoring & geocoding
│   ├── alarm.js            # Smart alerts & Best Time evaluation
│   ├── gemini.js           # Google Gemini AI integration
│   └── db.js               # SQLite persistence layer
├── src/
│   ├── components/         # Modular UI sections (overview, explore, route, health, alerts, ai, layout, etc.)
│   ├── hooks/              # Live air quality & geolocation hooks
│   ├── services/           # Frontend API clients
│   ├── types/              # TypeScript interfaces
│   └── utils/              # CPCB AQI calculator, personalization, smart alarm, atmosphere helpers
├── ml/                     # Bengaluru air quality dataset utilities (Python)
├── .env.example            # Environment variable template
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** v22+ (required for built-in `node:sqlite`)
- **npm** v10+

### 1. Clone the Repository
```bash
git clone https://github.com/pranathip910/Vayu-Sethu-AI.git
cd Vayu-Sethu-AI
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment Variables
Copy `.env.example` to `.env` (`.env` is gitignored so your API keys stay private):

```bash
cp .env.example .env
```

Update `.env` with your keys:

```env
PORT=3001
GEMINI_API_KEY=your_gemini_api_key_here
WAQI_TOKEN=your_waqi_token_here
# Optional: commercial Google Places autocomplete
GOOGLE_MAPS_API_KEY=
```

- Get a **Gemini API Key** from [Google AI Studio](https://aistudio.google.com/).
- Get a free **WAQI Token** from [aqicn.org/data-platform/token](https://aqicn.org/data-platform/token/).

### 4. Run Locally

**Option A — Vite dev server (with embedded Express API middleware):**
```bash
npm run dev
```

**Option B — Standalone backend (port `3001`) + Vite frontend together:**
```bash
npm run dev:standalone
```

Open **http://localhost:5173** in your browser.

---

## 📜 Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start Vite dev server with embedded `/api/*` backend |
| `npm run dev:standalone` | Start standalone Express server (`3001`) + Vite frontend (`5173`) |
| `npm run server` | Run the Express backend server only |
| `npm run build` | Type-check with `tsc -b` and build production bundle to `dist/` |
| `npm run lint` | Run `oxlint` static analysis across the codebase |
| `npm run preview` | Preview the production Vite build locally |

---

## 🤝 Contributing

1. Pull the latest changes from `main`:
   ```bash
   git pull origin main
   ```
2. Create a feature branch:
   ```bash
   git checkout -b feat/your-feature-name
   ```
3. Verify build and lint checks pass before committing:
   ```bash
   npm run lint
   npm run build
   ```
4. Commit your changes (ensuring `.env` and `data/` are excluded) and open a Pull Request.

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.
 
