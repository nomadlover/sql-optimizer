# ⚡ SQLyze — AI-Powered SQL Query Optimizer

**Paste a slow SQL query. Get it analyzed, optimized, and fixed instantly using AI.**

🔗 **Live Demo:** [https://sql-optimizer-ten.vercel.app](https://sql-optimizer-ten.vercel.app)

---

## What It Does

SQLyze analyzes SQL queries and returns:

- **Issues Found** — performance problems, bad practices, and bugs
- **Root Cause** — plain-language explanation of why each issue causes slowness
- **Optimized Query** — a fully rewritten, better version of your query
- **Index Recommendations** — exact `CREATE INDEX` statements to run
- **Performance Impact** — estimated improvement after applying fixes

---

## Demo

![SQLyze Screenshot](https://sql-optimizer-ten.vercel.app)

Paste any SQL query like this:

```sql
SELECT * FROM orders
WHERE customer_id = 5
ORDER BY created_at DESC
```

And get back a full AI-powered performance analysis in seconds.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | HTML, CSS, Vanilla JavaScript |
| Backend | Python, Flask |
| AI Engine | Groq API (LLaMA 3.3 70B) |
| Hosting — Backend | Render (free tier) |
| Hosting — Frontend | Vercel (free tier) |

---

## Run Locally

### Prerequisites
- Python 3.x installed
- A free [Groq API key](https://console.groq.com)

### Steps

**1. Clone the repo**
```bash
git clone https://github.com/nomadlover/sql-optimizer.git
cd sql-optimizer
```

**2. Install dependencies**
```bash
pip install flask flask-cors groq python-dotenv gunicorn
```

**3. Add your API key**

Create a `.env` file in the root folder:
```
GROQ_API_KEY=your_groq_api_key_here
```

**4. Start the backend**
```bash
python app.py
```

**5. Serve the frontend**

Open a second terminal:
```bash
cd frontend
python -m http.server 3000
```

**6. Open in browser**
```
http://localhost:3000
```

---

## Project Structure

```
sql-optimizer/
├── app.py              # Flask backend + Groq API integration
├── requirements.txt    # Python dependencies
├── .env                # API key (not committed)
├── .gitignore
└── frontend/
    ├── index.html      # Main UI
    ├── style.css       # Styling
    └── script.js       # Frontend logic
```

---

## Deployment

- **Backend** deployed on [Render](https://render.com) — free tier
- **Frontend** deployed on [Vercel](https://vercel.com) — free tier
- Environment variable `GROQ_API_KEY` set on Render dashboard

---

## About

Built by **Shivam Anand** — a 19-year-old economics student learning to build at the intersection of AI and data analytics.

This project was built entirely using free tools and AI assistance, with zero prior coding background. The goal was to ship something genuinely useful while learning how APIs, backends, and web deployment actually work.

More projects coming. Follow along.

---

## License

MIT — free to use, modify, and build on.
