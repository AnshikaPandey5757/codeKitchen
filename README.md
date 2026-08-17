# PitchCraft — AI Startup Pitch Generator & Investor Deck Coach

**PitchCraft** is a winner-level, AI-powered web application that turns raw startup ideas into structured, investor-ready pitch decks, 16:9 interactive slide presentations, speech teleprompter scripts, and Pitch Doctor investor readiness scoring in minutes.

Built for the **GCP / Claude Code Kitchen Hackathon**.

---

## 🌟 Key Features

1. **Idea → Structured Pitch Engine (Gemini 2.5 Flash)**:
   - Takes free-form paragraph descriptions or startup ideas.
   - Extracts structured key elements: *Problem Statement, Target Users/Customer Segment, Value Proposition, Business Model, Why Now, Traction Strategy, and Funding Ask*.
   - Generates 7 interactive 16:9 presentation slides with key metric highlights and speaker teleprompter notes.

2. **Winner-Level Differentiators**:
   - **📺 16:9 Interactive Slide Deck Presenter**: Keyboard-navigated presentation player (`ArrowRight`/`ArrowLeft`), custom themes (Midnight Indigo, Slate Luxury, Emerald Growth, Cyber Dark), and live presenter teleprompter notes.
   - **🩺 Pitch Doctor (Investor AI Evaluator)**: Provides a 0–100 Investor Readiness Score, breakdown across 5 core startup metrics (Problem Urgency, Market TAM, Value Prop Moat, Monetization Clarity, Pitch Flow), strengths, gaps, and action items.
   - **🎤 Speech & Script Coach**: Generates 30-second elevator hooks, 60-second speed pitches, and 3-minute presentation scripts with pacing timers.
   - **✍️ Inline AI Section Refinement**: Modify any pitch section with 1-click prompt chips ("Make punchier", "B2B SaaS focus", "Add metrics", "Y-Combinator focus") or custom instructions.

3. **Data Storage & Authentication (Firebase + Firestore)**:
   - Managed serverless user authentication with Firebase Auth (Email/Password & Google Sign In).
   - Instant 1-Click Guest Demo Mode for fast judging without account creation.
   - Document auto-saving under `users/{userId}/drafts/{draftId}` with Firestore security rules (`firestore.rules`) and automatic offline LocalStorage sync fallback.

4. **Multi-Format Export**:
   - Printable / PDF Slide Deck Export.
   - Markdown Document Export (ideal for YC applications or Notion).
   - Structured JSON Schema Download.

5. **Production GCP Cloud Run Readiness**:
   - Multi-stage Dockerfile (`Dockerfile`) with standalone Next.js bundling.
   - Secret Manager & environment template (`.env.example`).
   - Firestore security rules (`firestore.rules`).

---

## 🛠️ Technology Stack

| Layer | Technology | Rationale |
|---|---|---|
| **Frontend Framework** | Next.js 14+ (App Router, TypeScript, Tailwind CSS v4, Lucide Icons, Framer Motion) | Production-ready React framework with SSR/CSR and fluid responsive micro-interactions |
| **AI Extraction & Reasoning** | `@google/genai` (Gemini API) | Structured JSON generation and reasoning from unstructured text |
| **Auth & Data Persistence** | Firebase Auth + Firestore NoSQL | Serverless per-user document storage with security rules |
| **Container & Hosting** | Docker + GCP Cloud Run | Fully managed, autoscaling to zero, portable container hosting |

---

## 🚀 Quick Start (Local Development)

```bash
# 1. Install dependencies
npm install

# 2. Configure Environment Variables
cp .env.example .env.local
# Add your GEMINI_API_KEY and Firebase project keys

# 3. Run Development Server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🐳 Docker & Cloud Run Deployment

```bash
# Build production Docker container
docker build -t pitchcraft .

# Run container locally on port 8080
docker run -p 8080:8080 -e GEMINI_API_KEY="your_api_key" pitchcraft
```

To deploy to GCP Cloud Run:
```bash
gcloud builds submit --tag gcr.io/YOUR_PROJECT_ID/pitchcraft
gcloud run deploy pitchcraft --image gcr.io/YOUR_PROJECT_ID/pitchcraft --platform managed --allow-unauthenticated
```
