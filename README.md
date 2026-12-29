# Civilingo — Public Office Document Translator

**Civilingo** simplifies government procedures and translates public office documents through clear, step-by-step, offline-first guidance.

---

## 1. Application Name

**Civilingo** *(Civilingo — Public Office Document Translator)*  
**Category:** Government Services  
**Version:** `1.0.0` (`versionCode: 1`)

## 2. Application ID

| Platform | Identifier | Details |
| --- | --- | --- |
| **Android Package ID** | `com.civilingo.app` | Min SDK: API `24` (Android 7.0) · Target SDK: API `34` (Android 14) |
| **Repository** | `rithika078/civilingo` | https://github.com/rithika078/civilingo |
| **Offline APK Artifact** | `apk/civilingo-1.0.0.apk` | Signed APK (v2 & v3 signature schemes, ~53 KB) |

## 3. Application Features

Civilingo implements all **25 core prompts** (see [`PROMPTS.md`](PROMPTS.md) and [`prompts/`](prompts/)) strictly **on-device** with zero external servers or login required.

### A. Document Translation & Simplification
- **Plain-Language Simplifier (`#1`)** — rewrites legal/official text using **20 built-in plain-language replacement rules** and automatically extracts reference IDs, dates, monetary amounts, deadlines, mandatory actions, and matching legal glossary terms. Includes a built-in sample notice for instant testing.
- **Structured Bilingual Certificate & Form Translator (`#4`, `#7`, `#10`, `#15`, `#19`)** — field-by-field bilingual templates across **5 languages** (`EN` English, `HI` हिन्दी, `TA` தமிழ், `ES` Español, `FR` Français) for:
  - Birth Certificate (`#4`)
  - Income Certificate (`#7`)
  - Official Letter (`#10`)
  - Government Form (`#15`)
  - Educational Certificate (`#19`)
- **Public Office Instructions Decoder (`#23`)** — splits pasted official guidelines into *Mandatory Steps*, *Formatting & File Rules* (photo size, PDF limits, self-attestation), *Common Rejection Warnings*, and *Optional Items*.

### B. Government Service Guides & Requirements
- **10 Step-by-Step Service Guides (`#5`, `#6`, `#8`, `#9`, `#11`, `#13`, `#14`, `#16`, `#17`, `#18`, `#20`)** — interactive step tracking saved offline with live completion progress bars for:
  - Passport Application (`#5`)
  - Visa Documentation (`#6`)
  - Community / Caste Certificate (`#8`)
  - Property Registration Documents (`#11`)
  - Residence / Domicile Certificate (`#13`)
  - Driving Licence Application (`#14`)
  - Document Verification Prep (`#16`)
  - Voter ID Application (`#17`)
  - Pension Application (`#18`)
  - Marriage Certificate (`#20`)
- **Smart Document Finder (`#3`)** — filters required, conditional, and alternative documents by application goal and applicant profile (*First-time*, *Renewal*, *Student*, *Senior*, *Family*, *Minor*).
- **Grouped Requirements Reference (`#2`)** — organizes public office proofs into clear standard groups (*Identity Proof*, *Address Proof*, *Date of Birth Proof*, *Supporting Certificates*, *Forms & Photos*, *Originals to Carry*, *Photocopies / Scans*, *Receipts & Confirmations*).
- **Fee Breakdown Reference (`#22`)** — separates *Official* government fee categories from *Conditional* and *Optional / third-party* charges, with jurisdiction accuracy reminders.

### C. Productivity Tools & Offline Vault
- **Interactive Document Checklist Generator (`#21`)** — mark every document as **Have It**, **Copy**, or **Missing**, add custom items, monitor readiness %, print cleanly, reset, or save snapshots to the vault.
- **Personalized Government Guide Wizard (`#24`)** — selects a service, applicant situation, and already-owned documents; generates a prioritized action plan that skips completed items and highlights missing prerequisites first.
- **Offline Legal & Civic Glossary (`#12`)** — searchable **18-term** dictionary explaining terms such as *Affidavit*, *Self-Attested Copy*, *Encumbrance Certificate (EC)*, *Apostille*, *KYC*, *Stamp Duty*, and *Deficiency Notice* with context and everyday examples.
- **25-Prompt Explorer** — searchable, category-filtered index launching directly into every feature.
- **On-Device Saved Document Vault (`#25`)** — stores simplified notices, bilingual summaries, instructions, checklists, and personalized guides locally with search, category filters, rename/tag editing, delete, `.txt` export, and full `.json` vault backup.

### D. Experience & Accessibility
- **Material 3-inspired adaptive UI** — bottom navigation bar on mobile, side navigation rail on desktop (`>= 900px`), plus **Light & Dark themes** with system preference detection.
- **100% Offline-First Privacy** — no backend API, no account signup, no cloud upload; all records stay inside device storage.
- **Native Android Sharing** — JavaScript-to-Java bridge (`CivilingoNative.shareText`) opens the Android Share sheet when exporting documents from the APK.

## 4. End Users

Civilingo is built for anyone navigating public office paperwork without needing technical or legal training:

- **First-time citizens & applicants** applying for passports, voter IDs, driving licences, or residence/community certificates.
- **Students & parents** translating birth, income, and academic certificates for admissions, scholarships, or overseas study.
- **Travelers & visa applicants** organizing identity, itinerary, financial proof, and verification checklists.
- **Families & property buyers** understanding marriage certificates, sale deeds, title deeds, encumbrance certificates, and stamp-duty requirements.
- **Senior citizens & caregivers** following clear, respectful step-by-step guidance for pension applications and annual life-certificate reminders.
- **Multilingual & low-connectivity users** who need plain-language civic guidance in multiple languages (`EN`, `HI`, `TA`, `ES`, `FR`) completely offline.

## 5. Technical Flow

### Architecture Overview

```mermaid
flowchart TD
    U[User on Android Phone or Web Browser] --> UI[Adaptive UI Shell<br/>index.html + styles.css]
    UI --> APP[App Controller & State Engine<br/>app.js]

    APP --> DATA[(Offline Seed Dataset<br/>data.js<br/>25 Prompts · 10 Guides · 5 Templates · 18 Glossary Terms)]
    APP --> PROC[On-Device Processing Engines<br/>Plain-Language Regex Simplifier<br/>Fact & Deadline Extractor<br/>Instructions Classifier<br/>Guide Personalization Wizard]
    APP --> STORE[(Persistent Local Storage<br/>localStorage)]

    STORE --> K1[civilingo_theme / civilingo_lang]
    STORE --> K2[civilingo_step_progress]
    STORE --> K3[civilingo_checklists]
    STORE --> K4[civilingo_saved_docs]

    APP --> EXP{Export / Share Action}
    EXP -->|Web Browser| DL[Blob Download .txt / .json<br/>Clipboard Copy / Print]
    EXP -->|Android APK WebView| BRIDGE[MainActivity.java<br/>CivilingoNative.shareText]
    BRIDGE --> SHEET[Android System Share Sheet]
```

### Step-by-Step Runtime Flow

1. **Initialization (`app.js` → `init()`)**
   - Loads saved user preferences (`theme`, `lang`), service progress, checklists, and vault entries from `localStorage` (seeds a starter sample checklist on first launch).
   - Builds the adaptive navigation shell (bottom nav on mobile, rail on desktop) and opens the **Home** dashboard.
2. **Input & Feature Dispatch**
   - Users navigate via tabs (*Home*, *Translate*, *Guides*, *Tools*, *Saved*) or tap any of the **25 prompts** to jump directly to its linked workflow.
   - Switching the global language selector (`EN` / `HI` / `TA` / `ES` / `FR`) updates bilingual certificate and form field labels instantly without reloading.
3. **Local Processing (Zero Network Calls)**
   - **Simplifier:** applies 20 phrase-simplification rules, regex-extracts reference IDs, dates, amounts, and deadlines, detects mandatory sentences, and cross-links matching glossary terms.
   - **Structured Translator:** binds user entries to bilingual field schemas and formats printable/exportable summaries.
   - **Instructions Decoder:** classifies each line into mandatory steps, formatting rules, rejection warnings, or optional items.
   - **Checklist & Wizard:** tracks `have` / `copy` / `miss` states and computes missing prerequisites ahead of action steps.
4. **Persistence & Export**
   - Every theme change, language switch, guide step check, checklist update, and saved document persists immediately to `localStorage`.
   - On the web, exports download as `.txt` / `.json` blobs; inside the Android APK (`com.civilingo.app`), `window.CivilingoNative.shareText()` invokes Android's native `ACTION_SEND` Share sheet.
5. **Android Packaging Pipeline (`Civilingo-Android/build-apk.sh`)**
   - Bundles `Civilingo-Web/` assets directly into `file:///android_asset/index.html` inside a lightweight native WebView wrapper (`MainActivity.java`).
   - Compiles resources (`aapt2`), compiles Java bytecode (`javac`), converts to DEX (`d8`), aligns (`zipalign`), signs with v2/v3 signatures (`apksigner`), and outputs `apk/civilingo-1.0.0.apk`.

---

## Repository Structure

| Path | Description |
| --- | --- |
| `README.md` | Application overview, ID, features, end users, and technical flow |
| `PROMPTS.md` | Master specification of all 25 Civilingo prompts |
| `prompts/` | 25 individual structured prompt documents (`01-...md` to `25-...md`) |
| `Civilingo-Web/` | Offline-first responsive web app (`index.html`, `styles.css`, `data.js`, `app.js`, `manifest.json`) |
| `Civilingo-Android/` | Native Android WebView wrapper (`com.civilingo.app`), vector icon, and `build-apk.sh` |
| `apk/civilingo-1.0.0.apk` | Signed offline Android APK (`minSdk 24`, `targetSdk 34`, ~53 KB) |

## Run Locally (Web)

```bash
python3 -m http.server 8080 --directory Civilingo-Web
```

Open `http://localhost:8080` in your browser.

## Build the Android APK

Requires **JDK 17** and **Android SDK** (`platforms;android-34` and `build-tools;35.0.1`). Signing keystores (`*.keystore`) are intentionally ignored by Git; `build-apk.sh` generates a local dev keystore if none exists (replace it with your own private release keystore before store publishing).

```bash
bash Civilingo-Android/build-apk.sh
```

> **Disclaimer:** Civilingo provides plain-language, offline informational guidance only — not legal advice or certified translations. Always confirm final document rules, deadlines, and official fee schedules with the relevant government office.
