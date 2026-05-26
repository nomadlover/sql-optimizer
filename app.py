from flask import Flask, request, jsonify
from flask_cors import CORS
from groq import Groq
import os
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
CORS(app)

client = Groq(api_key=os.getenv("GROQ_API_KEY"))

@app.route("/analyze", methods=["POST"])
def analyze():
    data = request.get_json()
    sql = data.get("sql", "")

    if not sql:
        return jsonify({"error": "No SQL provided"}), 400

    prompt = f"""You are a senior database performance engineer.
Analyze this SQL query and return exactly 5 sections:

**1. Issues Found**
List every performance problem, bad practice, or bug. Be specific.

**2. Root Cause**
Explain why each issue causes slowness or errors in simple language.

**3. Optimized Query**
Rewrite the full query with all fixes applied. Wrap it in ```sql``` code block.

**4. Index Recommendations**
List exact CREATE INDEX statements to run. Wrap in ```sql``` block.

**5. Performance Impact**
Estimate improvement (e.g. "3x faster", "reduces full table scan of 1M rows").

SQL Query:
{sql}"""

    try:
        response = client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=[{"role": "user", "content": prompt}],
            max_tokens=2000
        )
        return jsonify({"result": response.choices[0].message.content})
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route("/", methods=["GET"])
def health():
    return jsonify({"status": "SQLyze backend running"})

if __name__ == "__main__":
    app.run(debug=True, port=5000)