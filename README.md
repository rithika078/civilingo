# Civilingo

People can find government procedures and service information confusing when details are spread across different sources. **Civilingo** simplifies government procedures and translates public office documents through clear, step-by-step, offline-first guidance.

## Features (All 25 Prompts)

- **Plain-Language Simplifier (`#1`)** — simplifies official notices locally and extracts dates, amounts, reference IDs, deadlines, mandatory actions, and glossary terms.
- **Structured Bilingual Translator (`#4`, `#7`, `#10`, `#15`, `#19`)** — field-by-field templates for Birth, Income, Official Letter, Government Form, and Educational certificates across `EN`, `HI`, `TA`, `ES`, and `FR`.
- **Instructions Decoder (`#23`)** — separates mandatory vs. optional steps, formatting rules, and common rejection warnings.
- **Government Service Guides (`#2`, `#3`, `#5`, `#6`, `#8`, `#9`, `#11`, `#13`, `#14`, `#16`, `#17`, `#18`, `#20`, `#22`)** — step-by-step progress tracking, Smart Document Finder, grouped requirements, and official vs. optional fee categories.
- **Tools & Offline Vault (`#12`, `#21`, `#24`, `#25`)** — interactive document checklists (*Have It / Copy / Missing*), personalized guide wizard, searchable legal glossary, 25-prompt explorer, and on-device saved document vault with `.txt` / `.json` export.

See [PROMPTS.md](PROMPTS.md) for the full expanded specification of all 25 prompts.

## Repository Structure

| Path | Description |
| --- | --- |
| `PROMPTS.md` | All 25 Civilingo prompts (short + expanded + UI copy + in-app mapping) |
| `Civilingo-Web/` | Offline-first responsive web app (zero external dependencies, light & dark themes) |
| `Civilingo-Android/` | Native Android WebView wrapper & build script (`com.civilingo.app`) |
| `apk/civilingo-1.0.0.apk` | Signed Android APK (Android 7.0+ / API 24+, target API 34, 53 KB) |

## Run Locally (Web)

```bash
python3 -m http.server 8080 --directory Civilingo-Web
```

Open `http://localhost:8080` in your browser.

## Build the Android APK

Requires JDK 17 and Android SDK (`platforms;android-34` + `build-tools;35.0.1`). Signing keystores (`*.keystore`) are intentionally ignored by Git; `build-apk.sh` generates a local dev keystore if one is not present (replace it with your own release keystore before publishing).

```bash
bash Civilingo-Android/build-apk.sh
```
