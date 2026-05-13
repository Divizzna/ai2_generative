// ============================================================
//  LegalLens AI — Frontend Script
// ============================================================

// ── Backend URL ──────────────────────────────────────────────
// Make sure your Flask server is running on port 5000.
const BACKEND_URL = "http://localhost:5000/analyze";

// ── File upload handler ──────────────────────────────────────
// When the user picks a .txt file, read it into the textarea.
document.getElementById("fileInput").addEventListener("change", function () {
  const file = this.files[0];
  if (!file) return;

  // Show the file name next to the upload button
  document.getElementById("fileName").textContent = file.name;

  // Read the file contents and put them in the textarea
  const reader = new FileReader();
  reader.onload = (e) => {
    document.getElementById("legalText").value = e.target.result;
  };
  reader.readAsText(file);
});

// ── Main analyze function ────────────────────────────────────
async function analyze() {
  const text = document.getElementById("legalText").value.trim();

  // Clear any previous error
  hideError();

  // Validate — don't send empty requests
  if (!text) {
    showError("Please paste a legal document or upload a .txt file before analyzing.");
    return;
  }

  // Show loading state
  setLoading(true);
  hideResults();

  try {
    // Send POST request to Flask backend
    const response = await fetch(BACKEND_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    });

    const data = await response.json();

    // Handle backend errors
    if (!response.ok || data.error) {
      showError(data.error || "Something went wrong. Please try again.");
      return;
    }

    // Render results to the page
    renderResults(data);

  } catch (err) {
    // Network error — backend probably not running
    showError(
      "Cannot reach the backend. Make sure Flask is running on port 5000.\n" +
      "Run: cd backend && python app.py"
    );
  } finally {
    setLoading(false);
  }
}

// ── Render results ───────────────────────────────────────────
function renderResults({ summary, clauses, risks, advice }) {
  // Summary
  document.getElementById("summaryText").textContent = summary || "No summary available.";

  // Clauses — render as list items
  const clausesList = document.getElementById("clausesList");
  clausesList.innerHTML = "";
  (clauses || []).forEach((clause) => {
    const li = document.createElement("li");
    li.textContent = clause;
    clausesList.appendChild(li);
  });

  // Risks — render as list items
  const risksList = document.getElementById("risksList");
  risksList.innerHTML = "";
  (risks || []).forEach((risk) => {
    const li = document.createElement("li");
    li.textContent = risk;
    risksList.appendChild(li);
  });

  // Advice
  document.getElementById("adviceText").textContent = advice || "No advice available.";

  // Show the results section
  const resultsEl = document.getElementById("results");
  resultsEl.classList.remove("hidden");

  // Smoothly scroll down to results
  resultsEl.scrollIntoView({ behavior: "smooth", block: "start" });
}

// ── Reset ────────────────────────────────────────────────────
function resetApp() {
  document.getElementById("legalText").value = "";
  document.getElementById("fileName").textContent = "";
  document.getElementById("fileInput").value = "";
  hideResults();
  hideError();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ── Helpers ──────────────────────────────────────────────────
function setLoading(isLoading) {
  const btn     = document.getElementById("analyzeBtn");
  const btnText = document.getElementById("btnText");
  const spinner = document.getElementById("btnSpinner");

  btn.disabled = isLoading;
  btnText.textContent = isLoading ? "Analyzing…" : "Analyze Document";
  spinner.classList.toggle("hidden", !isLoading);
}

function showError(msg) {
  const el = document.getElementById("errorMsg");
  el.textContent = msg;
  el.classList.remove("hidden");
}

function hideError() {
  document.getElementById("errorMsg").classList.add("hidden");
}

function hideResults() {
  document.getElementById("results").classList.add("hidden");
}
