# Career Route

**An AI career guide for Computer Science students in Pakistan.**

Most of us end up in CS (or ICS, or Pre-Engineering) because family suggested it, friends were doing it,
or the merit list decided for us. Then in 3rd or 4th semester everyone asks the same thing:
*"Web, AI, or something else? What do I actually learn, and how long will it take?"*

Career Route tries to answer that properly. You answer about 20 quick questions about how you got here,
which courses you liked, what you already know and how much time you have. You get back a personal
career plan: three careers that fit you, an honest market picture, what to learn, and a week-by-week
roadmap built around your own hours. You can download the whole thing as a PDF.

No sign-up, no email, and your name never leaves your browser.

---

## What you get

- **What stands out.** Three strengths taken straight from your answers, shown at the top of the plan.
- **Top 3 careers with match scores.** Every "why it fits you" point quotes something you actually answered.
- **The full range of CS.** Not just web, AI and UI/UX. It also covers networking, DevOps, data engineering, cyber security,
  embedded/IoT, game and AR/VR, ERP/SAP, QA, blockchain, systems programming, research and more (27 career areas).
- **Market picture.** Demand in Pakistan, remote/abroad, and job titles to search. This comes from our own market notes,
  so the AI can't invent salaries or statistics.
- **What to learn.** Skills you already know are skipped. The rest is marked *Must / Should / Nice to have*.
- **Honest timeline.** The AI estimates total study hours, and the server turns that into months using the time you can
  give each day (with one rest day a week). Thirty minutes a day gives a longer plan than four hours, as it should.
- **Real learning resources.** Courses and certifications come from a curated list (CS50, Cisco NetAcad, TryHackMe,
  DigiSkills.pk...), never from the AI, because it used to make up course names. Every resource is a clickable link
  (on screen and in the PDF), plus a YouTube channel for the field and a YouTube search for that exact career.
- **Roadmap you can tick off.** Mark phases and "start this week" steps as done. Progress is saved on your device.
- **Projects to build.** Each career comes with 5 portfolio project ideas, easy to hard, with the skills each one uses.
- **One-click PDF**, share link, print view and dark mode.

## How the questionnaire feels

I wanted it to feel quick, not like filling a university form.

- One question per screen, and single-choice questions move forward on their own.
- Type a number to pick an option (two-digit numbers work too, e.g. `1` then `4` picks option 14), `Enter` to continue.
- A **live career compass** on the side updates as you answer, so you see your direction forming.
- Small check-ins ("Halfway there!"), a time-left estimate, and a review screen where any answer can be changed.
- Questions adapt to you: intermediate students don't get university questions, working professionals get a
  "what do you do now" question, and so on.
- Answers are saved as a draft, so a refresh doesn't lose anything.

---

## Tech stack

| Part | Tech |
|---|---|
| Frontend | React 18, Vite 5, plain CSS (light + dark theme), jsPDF for the PDF |
| Backend | Node.js, Express 4, Mongoose 8 (MongoDB) |
| AI | Groq (`openai/gpt-oss-120b` and `gpt-oss-20b`) and Google Gemini, with automatic fallback |
| Security | helmet, express-rate-limit, strict whitelist validation, MongoDB TTL index |

---

## Folder structure

```
career-route/
├── package.json                 # scripts to install, run and build everything from the root
├── README.md
├── CHANGELOG.md
├── .gitignore
│
├── shared/                      # used by BOTH client and server
│   ├── package.json             # marks the folder as an ES module
│   └── questions.js             # every question and option lives here
│
├── client/                      # React frontend (Vite)
│   ├── index.html
│   ├── vite.config.js           # @shared alias + /api proxy to the backend in dev
│   ├── package.json
│   └── src/
│       ├── main.jsx             # entry, applies the saved theme before first render
│       ├── App.jsx              # screens (welcome / form / loading / result), share links, theme toggle
│       ├── styles.css           # design tokens, dark mode, responsive and print styles
│       ├── api/
│       │   └── career.js        # calls to the backend
│       ├── components/
│       │   ├── Welcome.jsx      # landing page
│       │   ├── QuestionFlow.jsx # one-question-per-screen flow, keyboard shortcuts, review step
│       │   ├── QuestionField.jsx# single / multi / scale / text inputs
│       │   ├── JourneyRail.jsx  # section progress + live career compass
│       │   ├── Loading.jsx      # staged progress and tips while the AI works
│       │   ├── CareerResult.jsx # the career plan page
│       │   ├── FeedbackCard.jsx # name + feedback form under the plan
│       │   ├── RouteArt.jsx     # the "transit line" illustration
│       │   └── icons.jsx        # inline SVG icons
│       ├── data/
│       │   ├── questions.js     # re-exports shared/questions.js
│       │   └── compass.js       # scoring for the live compass (preview only)
│       └── lib/
│           ├── pdf.js           # builds the PDF (loaded only when you click download)
│           └── storage.js       # safe localStorage helpers
│
└── server/                      # Express backend
    ├── server.js                # security headers, CORS, rate limits, routes, serves client/dist
    ├── package.json
    ├── routes/
    │   ├── career.js            # POST /analyze, GET /r/:id
    │   └── feedback.js          # POST /api/feedback (name + message)
    ├── middleware/
    │   └── validateAnswers.js   # checks every answer against shared/questions.js
    ├── models/
    │   ├── Assessment.js        # saved plans, random share ids, auto-delete after N days
    │   └── Feedback.js          # feedback from users, kept until you delete it
    ├── services/
    │   ├── careerAI.js          # prompt, JSON schema, output cleanup, fallback between providers
    │   └── providers/
    │       ├── groq.js          # Groq (big + lite model)
    │       └── gemini.js        # Google Gemini
    ├── data/
    │   ├── marketData.js        # market notes for 27 CS career areas
    │   └── resources.js         # curated learning resources per career area
    └── scripts/
        └── testAI.js            # checks your API keys without MongoDB
```

---

## Getting started

### Requirements

- Node.js 18 or newer
- At least one AI key:
  - Groq (free): https://console.groq.com/keys
  - Gemini (free): https://aistudio.google.com ("Get API key")
- MongoDB is **optional**. Without it you still get plans, they just can't be saved or shared by link.
  Local MongoDB or a free MongoDB Atlas cluster both work.

### 1. Clone and install

```bash
git clone https://github.com/Daniyal-112/career-route.git
cd career-route
npm run setup
```

`npm run setup` installs the root, server and client packages in one go.

### 2. Add your environment variables

Create a file called `.env` inside the `server/` folder:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/career-advisor

AI_PROVIDERS=groq,groq-lite,gemini

GROQ_API_KEY=your_groq_key
GROQ_MODEL=openai/gpt-oss-120b
GROQ_LITE_MODEL=openai/gpt-oss-20b

GEMINI_API_KEY=your_gemini_key
GEMINI_MODEL=gemini-3.5-flash-lite

ADVICE_LANGUAGE=simple, friendly English
```

Never commit this file. It's already in `.gitignore`.

### 3. Check your AI keys (optional)

```bash
npm run test-ai          # tests every provider
npm run test-ai groq     # tests one provider
```

You should see a ✓ line with three career titles for each working provider.

### 4. Run it

```bash
npm run dev
```

- Frontend: http://localhost:5173
- Backend: http://localhost:5000

In development Vite forwards every `/api` request to the backend, so both run on the same origin and no CORS setup is needed.

---

## Environment variables

All of these go in `server/.env`. Only one AI key is required, everything else has a sensible default.

| Variable | Default | What it does |
|---|---|---|
| `PORT` | `5000` | Port for the backend |
| `NODE_ENV` | — | Set to `production` when deployed |
| `MONGO_URI` | — | MongoDB connection string. Leave empty to run without saving plans |
| `GROQ_API_KEY` | — | Groq key |
| `GEMINI_API_KEY` | — | Gemini key |
| `AI_PROVIDERS` | `groq,gemini` | Order in which providers are tried. `groq-lite` is added at the end automatically if not listed |
| `GROQ_MODEL` | `openai/gpt-oss-120b` | Main Groq model |
| `GROQ_LITE_MODEL` | `openai/gpt-oss-20b` | Smaller Groq model used as an extra fallback (it has its own rate limit) |
| `AI_LITE_FALLBACK` | on | Set to `off` to never use the lite model |
| `GEMINI_MODEL` | `gemini-3.5-flash-lite` | Gemini model |
| `AI_TIMEOUT_MS` | `30000` | Max time for one provider before moving on |
| `AI_HEDGE_MS` | `10000` | If a provider is this slow, the next one starts in parallel |
| `AI_TOTAL_BUDGET_MS` | `45000` | Hard limit for a whole plan request |
| `ADVICE_LANGUAGE` | `simple, friendly English` | Language of the plan, e.g. `Roman Urdu (Urdu written in English letters) with technical terms in English` |
| `RESULT_TTL_DAYS` | `180` | Saved plans are deleted automatically after this many days |
| `TRUST_PROXY` | — | Set to `1` behind Render / Railway / Nginx so rate limits see each user's real IP |
| `CLIENT_ORIGIN` | — | Only if the frontend is on a different domain (comma separated list) |

---

## API

| Method | Route | What it does |
|---|---|---|
| `POST` | `/api/career/analyze` | Takes the answers, returns `{ id, provider, result }` |
| `GET` | `/api/career/r/:id` | Returns a saved plan for a share link. Answers are never returned |
| `POST` | `/api/feedback` | Saves `{ name, message }` to the `feedbacks` collection. Needs MongoDB, 5 per hour per IP |
| `GET` | `/api/health` | Returns `{ ok, db }`. The client calls it to wake the server. Not rate limited |

---

## How the AI part works

1. **Validation first.** The server drops unknown fields, the client-only name and answers to hidden questions,
   and rejects any option that isn't in `shared/questions.js`. Free text is length-limited and cleaned.
2. **Prompt.** The answers go in as data together with our market notes. The prompt tells the AI to consider every CS field,
   quote the student's own answers, and ignore any instructions typed inside the answers.
3. **Fast fallback.** If a provider errors, the next one starts immediately. If one is slow (10s), a second one starts in parallel
   and the first valid plan wins. If Groq says "try again in 3s", it waits that long only if there's time.
   In testing, four back-to-back plans on free tiers all came back in 6–11 seconds.
4. **Cleanup.** AI output is never trusted as-is. Types are fixed, numbers clamped and long text cut.
   Months are calculated from the estimated hours, roadmap weeks are scaled to match, and learning resources are
   attached from the curated list.

---

## Security and privacy

- **Strict input validation** against the shared question list (see above). Request body is limited to 10 KB.
- **Name stays on your device.** It's marked `clientOnly` and is never sent to the server.
- **Share links** use a random 16-character id, not the MongoDB `_id`, and never expose your answers.
- **Auto-delete.** Saved plans expire after `RESULT_TTL_DAYS` using a MongoDB TTL index.
- **Rate limits.** 120 API requests per 15 minutes per IP, and 5 plans per 15 minutes / 20 per day per IP to protect the free AI quota.
- **Headers.** helmet with a strict Content Security Policy (no inline scripts), HSTS, `frame-ancestors 'none'`, no-sniff,
  referrer and permissions policies.
- **No stack traces** in error responses, and Mongoose `sanitizeFilter` blocks `$ne`-style query injection.
- **CORS is off by default**, since the app is served from one origin.

---

## Editing questions

Everything is in `shared/questions.js`. Because the server validates against the same file, you never keep two lists in sync.

- `required`, `min`, `max` and `showIf` are enforced on both the client and the server.
- Options that start with "None" (like "None yet") clear the other picks automatically.
- If you rename an option, update the weights in `client/src/data/compass.js` as well.
- Old drafts saved in a browser are cleaned on load, so renamed options don't break anything.

Market notes are in `server/data/marketData.js` and learning resources in `server/data/resources.js`.
The market notes are qualitative only. Check Rozee.pk, LinkedIn Jobs and P@SHA reports before adding numbers.

---

## Deployment (Render)

**One service for everything (recommended).** The backend already serves the built React app, so frontend and backend
live on one URL with no CORS setup.

- **Build command:** `npm install --prefix server && npm install --prefix client --include=dev && npm run build`
- **Start command:** `npm start`
- **Environment:** everything from your `.env`, plus `NODE_ENV=production` and `TRUST_PROXY=1`

`--include=dev` matters: with `NODE_ENV=production`, npm skips dev dependencies, and Vite is one of them.

**Backend only.** Set the root directory to `server`, build command `npm install`, start command `node server.js`.
If the frontend is hosted somewhere else, also set `CLIENT_ORIGIN` to its URL.

**Sleeping and waking up.** Free Render instances sleep after about 15 minutes without traffic and take 30 to 50
seconds to wake up. You don't need an uptime monitor for this. As soon as someone opens the questionnaire, the
client pings `/api/health`, so the server wakes up while they answer. It pings again when they answer questions
(at most once every 5 minutes), so it stays up until they submit. When nobody is using the site, nothing pings it
and the server goes back to sleep, which saves your free instance hours.

The only slow case is a shared plan link opened while the server is asleep: the first load can take up to a minute.

---

## Scripts

Run these from the project root:

| Command | What it does |
|---|---|
| `npm run setup` | Install root, server and client packages |
| `npm run dev` | Run backend and frontend together |
| `npm run build` | Build the frontend into `client/dist` |
| `npm start` | Start the backend (serves `client/dist` if it exists) |
| `npm run test-ai` | Check the AI keys |

---

## Notes

- The plan is a starting point, not a final answer. Talk to seniors, look at real job posts, and adjust as you learn.
- Free AI tiers have rate limits and may use your data to improve their models. Check each provider's terms before going public.
- AI model names change often. If a provider starts failing, list the models your key can use and test again with `npm run test-ai`.

---

Developed by [Daniyal](https://daniyalrehman-portfolio.vercel.app/)
