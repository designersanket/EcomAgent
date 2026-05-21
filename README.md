# 🛍️ DealHunter AI — E-Commerce Deal Finder Agent

An AI-powered deal-finding agent for Indian shoppers that compares real-time prices across **Amazon, Flipkart, Myntra, Meesho, Croma, and Snapdeal** — all in one place.

![React](https://img.shields.io/badge/React-18-61DAFB?style=flat&logo=react)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=flat&logo=vite)
![Groq](https://img.shields.io/badge/AI-Groq%20LLaMA%203-orange?style=flat)
![SerpApi](https://img.shields.io/badge/Search-SerpApi-green?style=flat)
![License](https://img.shields.io/badge/license-MIT-blue?style=flat)

---

## ✨ Features

- 🔍 **Real-time price search** across 6 major Indian e-commerce platforms
- 🤖 **AI-powered analysis** using LLaMA 3.3 70B via Groq
- 💰 **Savings summary** — shows how much you save by picking the best deal
- 🏷️ **Deal cards** with product name, price, discount, offers, rating & direct buy link
- ⚖️ **Agent verdict** — AI recommends the best deal and explains why
- 💬 **Chat interface** — conversational, supports follow-up queries
- ⚡ **Blazing fast** — Groq's custom hardware makes responses near-instant
- 🌑 **Dark UI** — sleek dark theme built with inline React styles

---

## 🖥️ Demo

> Search for any product like `"best deal on iPhone 15"` or `"Sony WH-1000XM5 headphones"` and get live price comparisons instantly.

---

## 🏗️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18 + Vite 5 |
| AI Model | LLaMA 3.3 70B via Groq API |
| Live Search | SerpApi (Google Search) |
| Styling | Inline React styles + Google Fonts |
| Deployment | Vercel / Netlify ready |

---

## 🚀 Getting Started

### 1. Clone the repo

```bash
git clone https://github.com/designersanket/EcomAgent.git
cd EcomAgent
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

Create a `.env` file in the root:

```env
VITE_GROQ_API_KEY=your_groq_api_key_here
VITE_SERPAPI_KEY=your_serpapi_key_here
```

### 4. Get your free API keys

| Service | Free Tier | Link |
|---|---|---|
| **Groq** | Free, no credit card | [console.groq.com](https://console.groq.com) |
| **SerpApi** | 100 searches/month free | [serpapi.com](https://serpapi.com) |

### 5. Run the dev server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 📁 Project Structure

```
EcomAgent/
├── src/
│   ├── DealFinderAgent.jsx   # Main agent component
│   ├── App.jsx               # Root app
│   ├── main.jsx              # React entry point
│   └── styles.css            # Global reset styles
├── index.html                # HTML entry point
├── vite.config.js            # Vite config + API proxies
├── .env                      # API keys (not committed)
├── .gitignore
└── package.json
```

---

## ⚙️ How It Works

```
User Query
    │
    ▼
SerpApi Search (per platform)
    │   Searches Amazon, Flipkart, Myntra, Meesho, Croma, Snapdeal
    │   Returns real titles, prices, snippets & URLs
    ▼
Groq LLaMA 3.3 70B
    │   Receives live search data as context
    │   Extracts & structures deals into a consistent format
    ▼
Deal Cards UI
    │   Sorted by price (cheapest first)
    │   Best deal highlighted
    │   Savings summary + Agent verdict
```

---

## 🔒 Security

- API keys are stored in `.env` and never exposed to the browser in production
- `.env` is listed in `.gitignore` — never committed to git
- Vite proxy handles all API calls server-side during development

---

## 📦 Build for Production

```bash
npm run build
```

Output is in the `dist/` folder — deploy to Vercel, Netlify, or any static host.

> ⚠️ For production deployment, move API calls to a serverless backend (e.g. Vercel API routes) so keys are never exposed client-side.

---

## 🤝 Contributing

Pull requests are welcome! For major changes, open an issue first to discuss what you'd like to change.

---

## 📄 License

MIT © [Sanket](https://github.com/designersanket)
