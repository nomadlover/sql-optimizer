// LOCAL testing → http://localhost:5000
// After Render deploy → change this to ur Render URL
const BACKEND_URL = "https://sql-optimizer-85u2.onrender.com";

let optimizedSQL = "";

async function analyzeSQL() {
  const sql = document.getElementById("sqlInput").value.trim();

  if (!sql) {
    alert("Paste a SQL query first.");
    return;
  }

  document.getElementById("loading").classList.remove("hidden");
  document.getElementById("results").classList.add("hidden");
  document.getElementById("analyzeBtn").disabled = true;

  try {
    const res = await fetch(`${BACKEND_URL}/analyze`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sql })
    });

    const data = await res.json();

    if (data.error) throw new Error(data.error);

    optimizedSQL = extractOptimizedSQL(data.result);
    renderResult(data.result);

  } catch (err) {
    alert("Something went wrong: " + err.message);
  } finally {
    document.getElementById("loading").classList.add("hidden");
    document.getElementById("analyzeBtn").disabled = false;
  }
}

function renderResult(text) {
  let html = text
    .replace(/```sql([\s\S]*?)```/g, '<pre><code>$1</code></pre>')
    .replace(/```([\s\S]*?)```/g, '<pre><code>$1</code></pre>')
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/^### (.+)$/gm, '<h3>$1</h3>')
    .replace(/^## (.+)$/gm, '<h2>$1</h2>')
    .replace(/^# (.+)$/gm, '<h1>$1</h1>')
    .replace(/^\* (.+)$/gm, '<li>$1</li>')
    .replace(/^- (.+)$/gm, '<li>$1</li>')
    .replace(/(<li>.*<\/li>)/gs, '<ul>$1</ul>')
    .replace(/\n{2,}/g, '</p><p>')
    .replace(/\n/g, '<br>');

  document.getElementById("resultContent").innerHTML = `<p>${html}</p>`;
  document.getElementById("results").classList.remove("hidden");
  document.getElementById("results").scrollIntoView({ behavior: "smooth" });
}

function extractOptimizedSQL(text) {
  const match = text.match(/```sql([\s\S]*?)```/);
  return match ? match[1].trim() : "";
}

async function copyOptimized() {
  if (!optimizedSQL) {
    alert("No optimized SQL found in the result.");
    return;
  }
  await navigator.clipboard.writeText(optimizedSQL);
  const btn = document.getElementById("copyBtn");
  btn.textContent = "✓ Copied!";
  setTimeout(() => btn.textContent = "Copy Optimized SQL", 2000);
}

document.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key === "Enter") analyzeSQL();
});