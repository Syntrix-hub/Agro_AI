# AgroVision AI — Complete Project & Exhibition Presentation Guide

> **Tagline:** *Cultivating Intelligence. Growing Sustainability.*  
> **Live Web App:** https://agro-ai-taupe.vercel.app  
> **Live Backend API:** https://agrovision-ai-backend-g9gd.onrender.com  
> **GitHub Repository:** https://github.com/Syntrix-hub/Agro_AI

---

## Part 1: Understanding AgroVision AI (For Visitors, Farmers & General Audience)

### 1.1 The 60-Second Exhibition Pitch
> *"Farmers today face unpredictable weather, guesswork irrigation, late disease detection, and rising fertilizer costs. **AgroVision AI** solves this by connecting real physical farm sensors in the soil directly to an AI-powered agricultural command center. Our ESP32 hardware measures soil moisture, soil temperature, air temperature, and humidity in real time—automatically turning the water pump ON or OFF even without internet. Meanwhile, our cloud platform combines those live sensor readings with live satellite weather forecasts and 5 trained Machine Learning models to recommend the right crop, predict harvest yield, detect leaf diseases from a photo, optimize water and fertilizer usage, and deliver a spoken daily action plan in 11 Indian languages."*

### 1.2 The Real-World Problems It Solves
| Farming Challenge | Traditional Approach | AgroVision AI Solution |
|---|---|---|
| **Over-watering / Under-watering** | Fixed schedules or manual guesswork | Live ESP32 soil moisture probes + local fail-safe relay pump + FAO-56 ML irrigation engine |
| **Late Crop Disease Detection** | Waiting until leaves turn brown or consulting experts days later | Instant smartphone leaf photo diagnosis using PyTorch MobileNetV2 across 38 plant classes |
| **Wrong Crop / Fertilizer Guesswork** | Following neighbors' choices or fixed NPK bags | Soil NPK + pH + climate ML models tailored to crop stage and farm acreage |
| **Language & Literacy Barriers** | Complex English-only dashboards | AI Farm Co-Pilot with voice output (TTS) & voice input across 11 Indian languages |
| **Rural Connectivity Drops** | Cloud-only devices stop working offline | ESP32 controls the pump locally without Wi-Fi; web app caches Today's Plan and syncs offline actions when reconnected |

---

## Part 2: Complete System Architecture

```text
┌──────────────────────────────────────────────────────────────────────────────┐
│                         1. PHYSICAL HARDWARE LAYER                           │
│  ESP32 DevKit V1 (hardware_project_code.ino)                                 │
│  • DHT22 (GPIO 4): Air Temp & Humidity   • DS18B20 (GPIO 5): Soil Temp       │
│  • Capacitive Moisture (GPIO 34, 12-bit) • 16x4 I2C LCD (SDA=21, SCL=22)     │
│  • Active-LOW Relay (GPIO 26) -> Pump    • Status LED (27) + Buzzer (25)     │
│  [Runs local autonomous irrigation even when Wi-Fi is offline]               │
└──────────────────────────────────┬───────────────────────────────────────────┘
                                   │ Wi-Fi HTTP/HTTPS POST every 10s
                                   │ JSON: device_id, temp, humidity,
                                   │ soil_temperature, soil_moisture, pump_status
                                   ▼
┌──────────────────────────────────────────────────────────────────────────────┐
│                         2. BACKEND & AI ENGINE (FastAPI)                     │
│  Python 3.11 • FastAPI • SQLAlchemy (SQLite / PostgreSQL) • JWT Auth         │
│  • Ingestion: POST /api/sensors/esp32/telemetry (auto-binds via device_id)   │
│  • 5 ML Models: MobileNetV2 (PyTorch) + Random Forest + Extra Trees + GBR/GBC│
│  • Live External Feeds: Open-Meteo Weather Radar, Nominatim Geocoding        │
│  • AI Farm Agent: Synthesizes 9 data streams + Gemini LLM / Agronomic Engine │
└──────────────────────────────────┬───────────────────────────────────────────┘
                                   │ REST API (HTTPS / JSON, UTC Timestamps)
                                   ▼
┌──────────────────────────────────────────────────────────────────────────────┐
│                         3. WEB & MOBILE FRONTEND (React 19 + Vite)           │
│  • Live Sensors Telemetry & Recharts History (8s polling, local date & time) │
│  • Smart Borewell & Irrigation Command • Crop Health Pathology Scanner       │
│  • AI Farm Co-Pilot (11 Languages + Voice) • Ledger, Calendar, Map, Schemes  │
└──────────────────────────────────────────────────────────────────────────────┘
```

---

## Part 3: Hardware Layer Deep Dive (ESP32 IoT Node)

**Firmware File:** `D:\hardware_project_code\hardware_project_code.ino`  
**Microcontroller:** ESP32 DevKit V1 (Dual-core Xtensa LX6, 2.4 GHz Wi-Fi, 12-bit ADC)

### 3.1 GPIO Pin Mapping & Wiring Reference
| Component | Pin / Signal | ESP32 Pin | Power | Purpose |
|---|---|---|---|---|
| **DHT22** | Data | `GPIO 4` | `3V3` | Ambient air temperature (°C) & relative humidity (%) |
| **DS18B20** | OneWire Data | `GPIO 5` | `3V3` | Waterproof root-zone soil temperature probe (°C) |
| **Soil Moisture Sensor** | Analog (`AO`) | `GPIO 34` | `3V3` | 12-bit ADC (`0–4095`), averaged over 10 samples |
| **1-Channel Relay** | `IN` (Active-LOW) | `GPIO 26` | `VIN` (5V) | Switches irrigation water pump (`LOW` = ON, `HIGH` = OFF) |
| **Status LED** | Anode (+) | `GPIO 27` | — | Lights up when irrigation is active |
| **Buzzer** | Signal (+) | `GPIO 25` | — | Audible `1000 Hz` alert tone when irrigation triggers |
| **16x4 I2C LCD** | `SDA` / `SCL` | `GPIO 21` / `GPIO 22` | `VIN` (5V) | Live 4-line local display (`hd44780_I2Cexp`, auto-detects `0x27`/`0x3F`) |

### 3.2 Hardware Calibration, Safety & Offline Autonomy
1. **ADC Averaging & Calibration**:
   - Configures `analogReadResolution(12)` and `analogSetPinAttenuation(SOIL_MOISTURE_PIN, ADC_11db)`.
   - Reads 10 samples in `readSoilMoistureRaw()` to filter electrical noise, then maps `SENSOR_DRY = 4095` → `0%` and `SENSOR_WET = 1500` → `100%` (clamped `0–100%`).
2. **Fail-Safe Pump Logic**:
   - Initializes `RELAY_PIN` to `RELAY_OFF` (`HIGH`) before setting `pinMode(OUTPUT)` so the pump never glitches ON at boot.
   - Evaluates `irrigationRequired = moistureValid && soilMoisture < MOISTURE_THRESHOLD` (`30%`).
   - Controls the relay, LED, and buzzer **locally on the ESP32**, so field irrigation keeps working even if Wi-Fi drops.
3. **16x4 I2C LCD Display (`hd44780_I2Cexp`)**:
   - Uses `hd44780_I2Cexp` (native ESP32 compatibility, zero AVR warnings, automatic I2C address & pinout detection).
   - Displays all 4 telemetry rows simultaneously with `printLcdLine()` (16-char padded, flicker-free):
     - Row 0: `Moist: <pct>% [WiFi]` (or `[OFF]`)
     - Row 1: `T:<airTemp>C H:<humidity>%`
     - Row 2: `Soil T:<soilTemp>C`
     - Row 3: `PUMP:ON  WATER!` / `PUMP:OFF SOIL OK` / `CHECK SENSOR`
4. **Device Identity & Dual HTTP/HTTPS Upload**:
   - Uploads every `10,000 ms` (`SEND_INTERVAL`) with `"device_id": "ESP32-AGRO-01"`.
   - `sendToServer()` automatically selects `WiFiClient` for local LAN (`http://...`) and `WiFiClientSecure` for cloud deployments (`https://...`), with proper C++ stack lifetime (`executeHttpPost()` helper) so `HTTPClient` is destroyed before its underlying network client.

---

## Part 4: Machine Learning & AI Engine Deep Dive

All 5 production models are exposed via `GET /api/models/status` and live in `backend/models/` with versioned `metadata.json` and evaluation reports.

### 4.1 The 5 Core ML Models

| # | Model & File Location | Algorithm / Architecture | Dataset & Classes | Verified Evaluation Metrics |
|---|---|---|---|---|
| **1** | **Crop Health & Disease Classifier** (`backend/models/crop_health/`) | Two-Stage PyTorch **MobileNetV2** (Stage 1: Crop ID → Stage 2: Crop-Conditioned Pathology) | PlantVillage Benchmark (1,906 training samples; 14 crops, 38 disease/healthy classes) | Crop ID Acc: **98.54%** • Disease Test Acc: **94.74%** (`95.32%` on 342-sample eval report) • Macro F1: **94.76%** (`v2.1.0`) |
| **2** | **Precision Crop Recommendation** (`backend/models/crop_recommendation/`) | **Random Forest Classifier** + `StandardScaler` | 2,200 records across **22 crop species** (Features: N, P, K, Temp, Humidity, pH, Rainfall) | Test Accuracy: **99.55%** • Macro Precision: **99.58%** • Macro F1: **99.55%** |
| **3** | **Crop Yield Prediction** (`backend/models/yield_prediction/`) | **Extra Trees Regressor** + `ColumnTransformer` | 18,993+ cleaned Indian agriculture records (**54 crops**, **30 states**, **6 seasons**) | Test R²: **0.9505** • MAE: **0.9301 tonnes/ha** • RMSE: **2.4353 tonnes/ha** |
| **4** | **Smart Irrigation Engine** (`backend/models/smart_irrigation/`) | **Gradient Boosting Classifier** + **Gradient Boosting / Extra Trees Regressor** + FAO-56 physics | 15,000 FAO-56 crop water depletion records (25 crops, 5 soil types, 5 growth stages) | Classifier Test Acc: **98.33%** (`96.97%` F1; `99.27%` in metadata) • Volume R²: **0.9162** (`0.981` in metadata) |
| **5** | **Fertilizer Formulation Advisor** (`backend/models/fertilizer/`) | **Gradient Boosting Classifier** + ICAR Nutrient Budgeting | 15,000 ICAR soil chemistry & demand records (N, P, K, pH, crop, stage, soil, weather) | Test Accuracy: **98.33%** • Macro Precision: **98.36%** • Macro F1: **98.35%** |

### 4.2 AI Farm Agent (Digital Farm Co-Pilot)
- **9-Stream Context Synthesis (`gather_farm_context_bundle`)**: Unifies Farm Setup (GPS, soil, crop), Open-Meteo Weather, ESP32 Sensors, Borewell Pump State, Disease Scans, Crop Stage GDD model, Smart Irrigation, Fertilizer History, Yield Forecast, Crop Calendar, and Financial Ledger.
- **Structured 5-Point Advisory Format**: Every recommendation specifies **WHAT TO DO**, **WHY**, **WHEN**, **DATA USED**, and **CAUTION**.
- **Conflict Resolution & Integrity Rules**:
  - Never invents fake sensor values (marks missing probes clearly).
  - Supports **Google Gemini API** (when `GEMINI_API_KEY` is configured) with automatic fallback to the built-in agronomic reasoning engine.
  - Supports **11 Indian languages** with browser Text-to-Speech (TTS) & Speech-to-Text (STT), plus localStorage caching & offline action queue synchronization.

---

## Part 5: Backend, Frontend & Cloud Deployment Stack

### 5.1 Backend (`backend/`)
- **Framework**: FastAPI (`app/main.py`) with 25+ modular routers (`auth`, `farms`, `sensors`, `pumps`, `smart_irrigation`, `disease`, `crops`, `yield_api`, `fertilizer_recommendation`, `weather`, `ai_farm_agent`, `calendar`, `ledger`, `market_prices`, `government_schemes`, `marketplace`, `models_status`, etc.).
- **Database**: SQLAlchemy 2.x ORM with automatic schema migration (`run_auto_migrations()` in `app/database/session.py`), supporting local SQLite (`agrovision.db`) and cloud PostgreSQL (`DATABASE_URL`).
- **IoT Hardware Endpoints (`app/routers/sensors.py`)**:
  - `POST /api/sensors/esp32/telemetry`: Ingests full ESP32 JSON payloads, resolves the bound farm via `device_id` (`Farm.iot_device_id`) or `farm_id`, updates `moisture`, `temp`, `humidity`, and `soil_temp` nodes, logs historical `SensorReading` rows, flags `Warning` when a probe reports `null`, and updates `PumpController.hardware_connected = True`.
  - `POST /api/sensors/{farm_id}/bind-device`: Binds or unbinds a hardware `device_id` (e.g. `ESP32-AGRO-01`) to a farm.
  - `GET /api/sensors/{farm_id}/history`: Groups timestamped readings into chart-ready series and reports live hardware connection status.
- **UTC Timezone Normalization (`app/schemas/schemas.py`)**: `_ensure_utc_datetime` attaches UTC `+00:00` / `Z` to SQLite timestamps on `SensorOut`, `PumpControllerOut`, `PumpEventOut`, and `IoTAutomationStatusOut`.
- **Auth & Demo Seeding (`app/routers/auth.py`)**: JWT Bearer authentication (`python-jose` + `bcrypt`). Includes `_ensure_demo_farmer()` so clicking **Try Demo Farmer Account** (`nishan@agrovision.ai`) automatically initializes a starter farm and 7 sensor nodes on fresh cloud deployments.

### 5.2 Frontend (`frontend/`)
- **Stack**: React 19, Vite 8, Tailwind CSS 4, Framer Motion, Lucide Icons, Recharts, Leaflet / React-Leaflet, Axios.
- **Key Pages**:
  - **Public Experience**: Centered hero logo showcase with realistic farming photography (`Landing.jsx`), `AboutPage`, `FeaturesPage`, `AIFarmingPage`, and split-screen showcase `Login.jsx` (*"Empowering Agriculture Through Intelligence."*).
  - **Farmer Workspace**: `Dashboard`, `SensorsPage` (live 8s polling, ESP32 Device ID binding, live Recharts trend, local date & time clock), `IrrigationPage` (ML water target, AUTO/MANUAL pump & Emergency Stop controls, 8s live sensor sync, audit log), `CropHealthPage`, `CropRecommendation`, `YieldPrediction`, `FertilizerPage`, `WeatherPage`, `AssistantPage` (AI Farm Agent), `FarmLedgerPage`, `CropCalendarPage`, `MapViewPage`, `MarketPrices`, `GovernmentSchemesPage`, and `MarketplacePage`.
- **Cloud Deployment Architecture**:
  - **Backend**: Deployed on **Render** (`render.yaml`, Python 3.11.9, `uvicorn app.main:app --host 0.0.0.0 --port $PORT`).
  - **Frontend**: Deployed on **Vercel** (`frontend/vercel.json`, `api.js` pre-warms Render via `wakeBackend()` and handles 65s cold starts).

---

## Part 6: Live Exhibition Demo Script (5-Minute Walkthrough)

1. **Opening (Home & Login — 45 sec)**:
   - Open https://agro-ai-taupe.vercel.app (or `http://localhost:5173/`) showing the centered **AgroVision AI** logo, live preview bar, and 4 field showcase cards.
   - Click **Sign In** → show the split login page (*"Empowering Agriculture Through Intelligence."*) and click **Try Demo Farmer Account** (or log into your farm account).
2. **Hardware Live IoT Demo (90 sec — Best Judge Magnet!)**:
   - Point to the physical **ESP32 + 16x4 I2C LCD + Relay + DHT22 + DS18B20 + Soil Moisture Probe**.
   - Show the LCD displaying live moisture, air temp, humidity, soil temp, and pump status.
   - Hold the soil moisture probe in **dry air / dry soil** → watch the **Relay click ON**, LED light up, buzzer beep, and LCD switch to `PUMP:ON WATER!`.
   - Dip the probe into a **cup of wet soil / water** → watch the **Relay turn OFF** (`PUMP:OFF SOIL OK`), and within 8–10 seconds watch the **IoT Sensors** (`/sensors`) and **Smart Irrigation** (`/irrigation`) web pages update live on screen with the exact current date & time!
3. **AI & ML Capabilities Demo (90 sec)**:
   - Open **Crop Health** (`/crop-health`) and upload a leaf photo → show instant disease classification, severity, and treatment plan.
   - Open **Crop Recommendation** or **Yield Prediction** → show how soil N/P/K/pH and rainfall produce ranked recommendations and harvest forecasts.
4. **AI Farm Agent & Voice Co-Pilot (45 sec)**:
   - Open **AI Farm Agent** (`/ai-farm-agent`), switch language (e.g., **Kannada** or **Hindi**), and play the **spoken audio briefing** showing how non-English-speaking farmers can interact naturally.

---

## Part 7: Anticipated Judge Questions & Crisp Technical Answers

1. **Q: What happens if Wi-Fi or internet goes down in a rural farm?**  
   **A:** Two layers of resilience: (1) On the hardware side, the ESP32 evaluates moisture thresholds and switches the pump relay **locally** without requiring Wi-Fi. (2) On the web app, Today's Farm Plan is cached in `localStorage` and completed farmer tasks are queued offline and auto-synced when connectivity returns.
2. **Q: Why did you choose MobileNetV2 for leaf disease detection?**  
   **A:** MobileNetV2 uses depthwise separable convolutions and inverted residuals, giving **94.74%–95.32%** test accuracy across 38 classes with low memory footprint (~14 MB weights) and fast CPU inference (<50 ms), making it deployable even on lightweight cloud servers without expensive GPUs.
3. **Q: How do you prevent false disease scans when a user uploads a non-leaf photo?**  
   **A:** `disease_service.py` runs an OpenCV HSV green-foliage & Laplacian blur quality pre-screen before neural network inference, rejecting blurry or non-plant images instead of hallucinating a disease.
4. **Q: Why use a Random Forest / Gradient Boosting / Extra Trees ensemble instead of deep learning for tabular crop/irrigation/yield data?**  
   **A:** Tree ensembles excel on structured tabular agronomic features (NPK, pH, moisture, rainfall, categorical crop/soil/stage), achieving **98.33%–99.55%** classification accuracy and **0.9505 R²** with fast inference, feature-importance explainability, and zero overfitting on 2k–19k record datasets.
5. **Q: How does a physical ESP32 link securely to a specific farmer's account?**  
   **A:** Each farm stores a unique `iot_device_id` (bound by the authenticated farmer via `POST /api/sensors/{farm_id}/bind-device`). The ESP32 tags every JSON packet with `"device_id": "ESP32-AGRO-01"`, which `POST /api/sensors/esp32/telemetry` resolves to update only that farm's sensors and history.
