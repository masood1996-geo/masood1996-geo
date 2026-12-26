<p align="center">
  <a href="https://mavenwebcraft.com">
    <img src="assets/maven-logo-flat.png" alt="Maven Webcraft Logo" width="240px"/>
  </a>
</p>

<h1 align="center">
  <img src="https://media.giphy.com/media/hvRJCLFzcasrR4ia7z/giphy.gif" width="30px"/> Hi, I'm <strong>Masood Sultan</strong>
</h1>

<p align="center">
  <a href="https://www.arbeit.fit"><img src="https://img.shields.io/badge/Arbeit.fit-Live_App-00C7B7?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Arbeit.fit"/></a>
  <a href="https://www.linkedin.com/in/masood1996/"><img src="https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge" alt="LinkedIn"/></a>
  <a href="https://orcid.org/0000-0003-3123-1461"><img src="https://img.shields.io/badge/ORCID-0000--0003--3123--1461-A6CE39?style=for-the-badge&logo=orcid&logoColor=white" alt="ORCID"/></a>
  <a href="mailto:info@masoodsultan.com"><img src="https://img.shields.io/badge/Email-6D4AFF?style=for-the-badge&logo=protonmail&logoColor=white" alt="Email"/></a>
  <a href="https://github.com/masood1996-geo"><img src="https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub"/></a>
  <a href="https://mavenwebcraft.com"><img src="https://img.shields.io/badge/Agency-Maven_Webcraft-2E86C1?style=for-the-badge" alt="Maven Webcraft"/></a>
</p>

<p align="center">
  <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=22&pause=1000&color=38BDF8&center=true&vCenter=true&multiline=true&repeat=true&width=740&height=115&lines=Geoscientist+%7C+AI+%26+Automation+Developer;Creator+of+Arbeit.fit+(AI+Job+Hunter);Berlin%2C+Germany+%7C+MSc+Global+Change+Geography" alt="Typing SVG" />
</p>

---

## About Me

```yaml
name:       Masood Sultan
role:       Geoscientist & AI / Automation Engineer
education:  MSc Global Change Geography - Humboldt University of Berlin (Grade: 2.14)
focus:      Earth Sciences, AI Systems, Automation, Geospatial Engineering
location:   Berlin, Germany
portfolio:  https://masoodsultan.com | https://www.arbeit.fit | https://mavenwebcraft.com
mail:       info@masoodsultan.com
```

I'm a **Geoscientist and AI Developer** based in Berlin. My work fuses **Earth Sciences**, **LLM-driven Autonomous Agents**, **GeoSpatial Intelligence**, and **Full-Stack Engineering**. I specialize in turning complex, multi-source data streams and manual workflows into reliable automated data and web systems.

- **Creator of [Arbeit.fit](https://www.arbeit.fit)** (`ai-job-hunter`, private repository): Private AI-assisted CV analysis & evidence-bound job matching engine.
- **Built [OmniWatch](https://omniwatch.masoodsultan.com/)** ([GitHub](https://github.com/masood1996-geo/OmniWatch)): Live provenance-tracked OSINT dashboard (Rust v3.0.0 Axum/Tokio/SQLite + Next.js 16 + MapLibre GL) across 49 adapters and 39 map layers.
- **Built [Brother in Need](https://brotherinneed.masoodsultan.com/)**: Pseudonymous 1-to-1 peer conversation platform for adults 18+ (web live; Android app pending Google Play Store approval).
- **Built [KP-Trainer](https://kp.masoodsultan.com/)**: Free, ad-free, privacy-first web app for Germany's medical licensing exam (*Kenntnisprüfung*, § 37 ÄApprO) packed into 672 KB of vanilla JS with optional dual-model AI review ([write-up](https://blog.masoodsultan.com/posts/kp-trainer-free-kenntnispruefung-prep) | [LinkedIn](https://www.linkedin.com/feed/update/urn:li:activity:7542358824985440256/)).
- **Built [TerraMind Core](https://github.com/masood1996-geo/terramind-core)**: Real-time disaster intelligence fusing USGS, NASA EONET, NOAA, NASA FIRMS, GDACS & GlobalBuildingAtlas.
- **Built [OpenHouse Bot](https://github.com/masood1996-geo/openhouse-bot-prime)**: AI apartment hunting bot scraping 50+ portals with 24/7 Telegram alerts.
- **Built [AI Scraper](https://github.com/masood1996-geo/ai-scraper-prime)**: AI-assisted web scraper with failure recovery and domain memory with Open WebUI integration.
- **Developed the KIEA Framework**: Adaptive water governance diagnostic framework & engine for climate change adaptation.
- Founder & Lead Engineer at **[Maven Webcraft](https://mavenwebcraft.com)** (Agency digital solutions).
- **MSc** in Global Change Geography from **Humboldt University of Berlin** (Grade 2.14, 2026).
- **BSc** in Geophysics from **Bahria University Karachi** (CGPA 3.55/4.00).

---

## Flagship Projects

### [Arbeit.fit: Find work that fits](https://www.arbeit.fit) | `ai-job-hunter` (private repository)
> **Private AI-Assisted CV Analysis & Evidence-Bound Job Matching Platform**
> - **Privacy-First Parsing**: Local SHA-256 digest calculation and automatic PII masking (names, emails, phone numbers, addresses replaced prior to LLM processing).
> - **Evidence-Bound Matching**: Provider-agnostic LLM routing (OpenRouter & any OpenAI-compatible API) scores candidate suitability strictly against verified profile facts.
> - **Multi-Source Discovery**: Integrated with `ai-scraper` to search 50+ company portals and job boards automatically.
> - **Open WebUI Ready**: Exposes full CLI and native Open WebUI tool extensions (`open_webui_tool.py`) for custom AI agent integration.

### [OmniWatch](https://omniwatch.masoodsultan.com/) | [GitHub](https://github.com/masood1996-geo/OmniWatch) | Live Dashboard
> **Provenance-Tracked OSINT & Situational Awareness Platform (v3.0.0)**
> - **Rust v3.0.0 Engine**: Static Rust (`Axum`, `Tokio`, `SQLite`) backend with concurrent sweeps, monotonic SSE replay ring, scoped hashed API keys, rate limits, retry-backed alerting (webhook/Telegram/SMTP), OpenAPI 3.1, and 71 Rust tests (54 unit, 17 API).
> - **Provenance First**: Every signal is labeled with provider, license, attribution, fetch class (`LIVE` / `DELAYED`), timestamp basis, source URL, and confidence score with no fabricated data.
> - **Multi-Domain Coverage**: 49 source adapters across 39 toggleable MapLibre GL layers (`STD`, `SAT`, `FLIR`, `NVG`, `CRT`) spanning seismic/wildfire/weather hazards, military ADS-B & AIS maritime tracks, satellites, cyber/outages, markets, sanctions, health alerts, and news feeds.

### [Brother in Need](https://brotherinneed.masoodsultan.com/) | Web Live · Android Play Store Approval Pending
> **Quiet, Pseudonymous 1-to-1 Peer Conversation Platform (Adults 18+)**
> - **Private by Design**: Email/password sign-in keeps email private while peers see `@Pseudonym`. Focused 30-minute text conversations run over encrypted WebSockets (`WSS`) and are not archived in the application database - no feeds, algorithms, transcripts, ads, or AI training on conversations.
> - **Intent-Based Pairing**: Enter topic rooms in Town Square and choose `talk`, `listen`, or `mutual` intent to match with someone looking for the same conversation type.
> - **Safety, Access & Care**: One-click reporting, instant blocking, self-service account deletion, built-in accessibility controls, and a region-filtered crisis directory. Web app is live; Android app is pending Google Play Store approval.

### [KP-Trainer](https://kp.masoodsultan.com/) | Live Web App · [Write-Up](https://blog.masoodsultan.com/posts/kp-trainer-free-kenntnispruefung-prep) · [LinkedIn](https://www.linkedin.com/feed/update/urn:li:activity:7542358824985440256/)
> **Free, Ad-Free, Privacy-First Trainer for Germany's *Kenntnisprüfung* (§ 37 ÄApprO)**
> - **Zero-Framework Curriculum**: 200 clinical vignette MCQs across 7 subjects (10 disjoint 20-question mock exams), 24 full patient oral cases, 6 mixed examiner rounds (240 questions, 1,117 checklist items), 66 searchable notes, up to 258 SM-2-style spaced-repetition flashcards, and 221 guideline and statute references in 672 KB of raw HTML, CSS, and vanilla JS.
> - **Local-First & Opt-In AI**: Zero ads, zero analytics, and a strict CSP; progress stays in `localStorage` with JSON backup. Optional Google sync requests only the opaque account ID (no name or email). Under separate GDPR consent, written AI feedback pairs DeepSeek (US OpenRouter hosts) with Mistral (France) without forwarding user ID or IP, and spoken answers buffer in server RAM only for ElevenLabs transcription.
> - **Honest Boundaries**: All exam content is AI-generated, not reviewed by licensed physicians, and strictly for study rather than patient care.

### [TerraMind Core](https://github.com/masood1996-geo/terramind-core) | [Live Demo](https://huggingface.co/spaces/masood1996/terramind-core)
> **Real-Time Global Disaster & Risk Intelligence Platform**
> - Fuses **USGS Earthquakes**, **NASA EONET Wildfires**, **NOAA Weather Alerts**, **NASA FIRMS Satellite Fire Detection**, **GDACS Alerts**, and **GlobalBuildingAtlas** exposure into a single unified Express/TypeScript API and interactive map dashboard.
> - Features an embedded AI-powered GeoScience assistant for automated natural disaster hazard analysis.

### [OpenHouse Bot](https://github.com/masood1996-geo/openhouse-bot-prime) | [Live Demo](https://huggingface.co/spaces/masood1996/openhouse-bot)
> **AI-Powered Global Apartment Hunter with Telegram Integration**
> - Scrapes over 50 real estate platforms globally, filters apartment listings using customizable LLM criteria, and delivers real-time Telegram alerts 24/7.
> - Authenticated Telegram bot handler with automated deduplication and budget/location validation.

### [AI Scraper](https://github.com/masood1996-geo/ai-scraper-prime)
> **AI-Assisted Web Scraper with Failure Recovery**
> - Headless Chrome + LLM extraction pipeline with structured retry and failure-recovery routines.
> - Features a 7-step command safety validation pipeline, domain-scoped prompt refinement, and Open WebUI GUI tool bindings.

### [KIEA Diagnostic Engine](https://github.com/masood1996-geo/kiea-diagnostic)
> **Evidence-First Diagnostic Engine for Climate Adaptation & Water Governance**
> - Operationalizes the Conditional Enabling Framework (KIEA: Knowledge, Institutional, Equity, Adaptive performance) developed in Master's research at Humboldt University of Berlin.

### [Maven Webcraft Agency](https://mavenwebcraft.com)
> **Modern Web Development & Agency Digital Platform**
> - Next.js agency site supporting client onboarding, Appwrite TablesDB lead capture, and search engine optimization across EU, US, and Asian markets.

---

## Featured Repositories

<p align="center">
  <a href="https://github.com/masood1996-geo/OmniWatch">
    <img align="center" src="https://github-readme-stats-fast.vercel.app/api/pin/?username=masood1996-geo&repo=OmniWatch&theme=tokyonight&hide_border=true&border_radius=10" alt="OmniWatch" />
  </a>
  <a href="https://github.com/masood1996-geo/openhouse-bot-prime">
    <img align="center" src="https://github-readme-stats-fast.vercel.app/api/pin/?username=masood1996-geo&repo=openhouse-bot-prime&theme=tokyonight&hide_border=true&border_radius=10" alt="openhouse-bot-prime" />
  </a>
  <a href="https://github.com/masood1996-geo/kiea-diagnostic">
    <img align="center" src="https://github-readme-stats-fast.vercel.app/api/pin/?username=masood1996-geo&repo=kiea-diagnostic&theme=tokyonight&hide_border=true&border_radius=10" alt="kiea-diagnostic" />
  </a>
</p>

---

## Tech Stack & Expertise

<table>
<tr>
<td valign="top" width="33%">

### Languages
![Python](https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white)
![Rust](https://img.shields.io/badge/Rust-000000?style=flat-square&logo=rust&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![R](https://img.shields.io/badge/R-276DC3?style=flat-square&logo=r&logoColor=white)
![C++](https://img.shields.io/badge/C++-00599C?style=flat-square&logo=cplusplus&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-663399?style=flat-square&logo=css&logoColor=white)

</td>
<td valign="top" width="33%">

### Frontend & UI
![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![Next.js](https://img.shields.io/badge/Next.js-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-9135FF?style=flat-square&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Android](https://img.shields.io/badge/Android-3DDC84?style=flat-square&logo=android&logoColor=white)

</td>
<td valign="top" width="33%">

### Backend & APIs
![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=flat-square&logo=express&logoColor=white)
![Flask](https://img.shields.io/badge/Flask-000000?style=flat-square&logo=flask&logoColor=white)
![REST APIs](https://img.shields.io/badge/REST_APIs-009688?style=flat-square)
![OpenAPI](https://img.shields.io/badge/OpenAPI-000000?style=flat-square&logo=swagger&logoColor=85EA2D)
![WebSockets](https://img.shields.io/badge/WebSockets-475569?style=flat-square)
![SSE](https://img.shields.io/badge/SSE-0EA5E9?style=flat-square)
![Zod](https://img.shields.io/badge/Zod-408AFF?style=flat-square&logo=zod&logoColor=white)
![Pydantic](https://img.shields.io/badge/Pydantic-E92063?style=flat-square&logo=pydantic&logoColor=white)

</td>
</tr>
<tr>
<td valign="top" width="33%">

### LLM Providers & APIs
![OpenRouter](https://img.shields.io/badge/OpenRouter-0F172A?style=flat-square&logo=openrouter&logoColor=94A3B8)
![OpenAI](https://img.shields.io/badge/OpenAI-10A37F?style=flat-square)
![Anthropic Claude](https://img.shields.io/badge/Anthropic_Claude-D97757?style=flat-square&logo=claude&logoColor=white)
![Google Gemini](https://img.shields.io/badge/Google_Gemini-8E75B2?style=flat-square&logo=googlegemini&logoColor=white)
![Meta Llama](https://img.shields.io/badge/Meta_Llama-0467DF?style=flat-square&logo=meta&logoColor=white)
![Mistral AI](https://img.shields.io/badge/Mistral_AI-FA520F?style=flat-square&logo=mistralai&logoColor=white)
![DeepSeek](https://img.shields.io/badge/DeepSeek-5786FE?style=flat-square&logo=deepseek&logoColor=white)
![Hugging Face](https://img.shields.io/badge/Hugging_Face-000000?style=flat-square&logo=huggingface&logoColor=FFD21E)
![LLM Routing](https://img.shields.io/badge/LLM_Routing-Any_API_Provider-6E56CF?style=flat-square)

</td>
<td valign="top" width="33%">

### Local LLM & Tooling
![Ollama](https://img.shields.io/badge/Ollama-000000?style=flat-square&logo=ollama&logoColor=white)
![Open WebUI](https://img.shields.io/badge/Open_WebUI-00C7B7?style=flat-square)
![MCP](https://img.shields.io/badge/MCP-000000?style=flat-square&logo=modelcontextprotocol&logoColor=white)
![Gradio](https://img.shields.io/badge/Gradio-F97316?style=flat-square&logo=gradio&logoColor=white)

</td>
<td valign="top" width="33%">

### Data & Storage
![SQLite](https://img.shields.io/badge/SQLite-003B57?style=flat-square&logo=sqlite&logoColor=white)
![Appwrite](https://img.shields.io/badge/Appwrite-FD366E?style=flat-square&logo=appwrite&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-DD2C00?style=flat-square&logo=firebase&logoColor=white)

</td>
</tr>
<tr>
<td valign="top" width="33%">

### DevOps & Deployment
![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-2088FF?style=flat-square&logo=githubactions&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-222222?style=flat-square&logo=githubpages&logoColor=white)
![Cloudflare Pages](https://img.shields.io/badge/Cloudflare_Pages-F38020?style=flat-square&logo=cloudflarepages&logoColor=white)
![Chrome Web Store](https://img.shields.io/badge/Chrome_Web_Store-4285F4?style=flat-square&logo=chromewebstore&logoColor=white)

</td>
<td valign="top" width="33%">

### Scraping & Automation
![Playwright](https://img.shields.io/badge/Playwright-2EAD33?style=flat-square)
![Selenium](https://img.shields.io/badge/Selenium-43B02A?style=flat-square&logo=selenium&logoColor=white)
![Headless Chrome](https://img.shields.io/badge/Chrome_Headless-4285F4?style=flat-square&logo=googlechrome&logoColor=white)
![BeautifulSoup](https://img.shields.io/badge/BeautifulSoup-3776AB?style=flat-square&logo=python&logoColor=white)
![Telegram Bot API](https://img.shields.io/badge/Telegram_Bot_API-26A5E4?style=flat-square&logo=telegram&logoColor=white)

</td>
<td valign="top" width="33%">

### Geoscience & GIS
![ArcGIS](https://img.shields.io/badge/ArcGIS-2C7AC3?style=flat-square&logo=arcgis&logoColor=white)
![QGIS](https://img.shields.io/badge/QGIS-589632?style=flat-square&logo=qgis&logoColor=white)
![MapLibre](https://img.shields.io/badge/MapLibre-396CB2?style=flat-square&logo=maplibre&logoColor=white)
![Petrel](https://img.shields.io/badge/Schlumberger_Petrel-0070C0?style=flat-square)
![ERDAS](https://img.shields.io/badge/ERDAS_IMAGINE-008080?style=flat-square)
![3D Geomodelling](https://img.shields.io/badge/3D_Geomodelling-FF8C00?style=flat-square&logo=threedotjs&logoColor=white)
![3D Seismic](https://img.shields.io/badge/3D_Seismic-8B0000?style=flat-square)

</td>
</tr>
</table>

**Spoken Languages:** English (C1) · Urdu (C1) · Hindi (B1) · German (B1)

---

## GitHub Stats

<p align="center">
  <img height="180em" src="https://github-readme-stats-fast.vercel.app/api?username=masood1996-geo&show_icons=true&theme=tokyonight&hide_border=true&border_radius=10&include_all_commits=true&count_private=true" alt="GitHub Stats" />
  <img height="180em" src="https://github-readme-stats-fast.vercel.app/api/top-langs/?username=masood1996-geo&layout=compact&theme=tokyonight&hide_border=true&border_radius=10" alt="Top Languages" />
</p>

<p align="center">
  <img src="https://streak-stats.demolab.com/?user=masood1996-geo&theme=tokyonight&hide_border=true&border_radius=10" alt="GitHub Streak" />
</p>

---

## Education & Research

| Degree | Field | Institution | Year | Details |
|--------|-------|-------------|------|---------|
| **MSc** | Global Change Geography | Humboldt University of Berlin  | 2019-2026 | Grade: **2.14** *(Completed)* |
| **BSc** | Geophysics | Bahria University Karachi  | 2014-2018 | CGPA: **3.55 / 4.00** *(Completed)* |

### Peer-Reviewed Research
- **3D Geomodelling Case Study**: *A case study of 3D geomodelling of Frontier Formation Second Wall Creek Sand, Teapot Dome, Wyoming, USA*. Published in the **Journal of Applied Geophysics**, Vol. 180, 104114 (September 2020). [DOI: 10.1016/j.jappgeo.2020.104114](https://doi.org/10.1016/j.jappgeo.2020.104114)
- **Rebound Effect in Water Resources**: Water supply & demand dynamics in developed economies *(In Progress)*

### Master's Thesis: The KIEA Framework for Adaptive Water Governance
**Title:** *A Critical Review of Participatory Approaches in Water Management for Climate Change Adaptation*

Developed the **Conditional Enabling Framework (KIEA)** to diagnose participatory water governance under climate stress:
1. **Knowledge Performance (K):** Integration and accessibility of scientific & local evidence for time-sensitive decision-making.
2. **Institutional Performance (I):** Ensuring participatory outputs translate into legally binding decisions.
3. **Equity Performance (E):** Procedural safeguards protecting marginalized groups from elite capture.
4. **Adaptive Performance (A):** Continuous rule revision and monitoring as climatic baselines shift.

<p align="center">
  <img src="assets/thesis_fig_p53_1.jpeg" alt="KIEA Weakest Link Logic" width="60%">
  <br><em>Figure: The KIEA Dimensions. Weakest link logic dictates overall governance bounds.</em>
</p>

---

## Awards & Achievements

- **3rd Runner-up**: Imperial Barrel Awards, Asia Pacific Region (AAPG)
- **Rector Honor Award**: Bahria University Karachi (2014-2018)
- **Behr-e-Paima Survey Vessel Boarding**: Pakistan Navy (2015)
- **Multiple Academic Merit Scholarships**

---

## Professional Memberships

| Organization | Role |
|--------------|------|
| Pakistan Association of Petroleum Geoscientist (PAPG) | Student Vice President (2017-2018) |
| American Association of Petroleum Geologist (AAPG) | Student Member |
| Society of Exploration Geophysicist (SEG) | Student Treasurer (2016-2018) |
| HOPE (Help Of Patients In Exigency By Students) | Ambassador |

---

## Activity Graph

[![Activity Graph](https://ghchart.rshah.org/38BDF8/masood1996-geo)](https://github.com/masood1996-geo)

---

<p align="center">
  <img src="https://komarev.com/ghpvc/?username=masood1996-geo&style=for-the-badge&color=38BDF8&label=PROFILE+VIEWS" alt="Profile Views" />
</p>

<p align="center">
  <em> Earth Sciences, Geospatial Engineering, and AI Systems.</em>
</p>
