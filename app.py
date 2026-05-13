# ============================================================
#  LegalLens AI - Backend (Flask + Google Gemini)
#  Run: python app.py
# ============================================================

import os
import json
from flask import Flask, request, jsonify
from flask_cors import CORS
import google.generativeai as genai

# ── App setup ────────────────────────────────────────────────
app = Flask(__name__)
CORS(app)  # Allows frontend (served from a different port) to talk to this backend

# ── Gemini API Key ───────────────────────────────────────────
# Replace the string below with your actual Gemini API key.
# Get one free at: https://aistudio.google.com/app/apikey
GEMINI_API_KEY = "YOUR_GEMINI_API_KEY_HERE"

genai.configure(api_key=GEMINI_API_KEY)

# Use Gemini 1.5 Flash — fast and free-tier friendly
model = genai.GenerativeModel("gemini-1.5-flash")

# ── Prompt template ──────────────────────────────────────────
LEGAL_PROMPT = """You are a friendly legal assistant helping everyday people understand legal documents.

Analyze the legal document below and respond ONLY with a valid JSON object (no markdown, no extra text).

The JSON must have exactly these four keys:
  "summary"  – A short, plain-English summary (3–5 sentences) of what this document is about.
  "clauses"  – An array of 3–6 strings, each naming and briefly explaining an important clause.
  "risks"    – An array of 3–5 strings, each describing a risky or one-sided term the user should watch out for.
  "advice"   – 2–4 sentences of practical advice for the user before they sign or agree to this document.

Legal document:
\"\"\"
{document_text}
\"\"\"
"""

# ── /analyze endpoint ────────────────────────────────────────
@app.route("/analyze", methods=["POST"])
def analyze():
    """
    Accepts JSON: { "text": "<legal document text>" }
    Returns  JSON: { "summary": "...", "clauses": [...], "risks": [...], "advice": "..." }
    """
    data = request.get_json()

    # Basic validation
    if not data or "text" not in data or not data["text"].strip():
        return jsonify({"error": "No document text provided."}), 400

    document_text = data["text"].strip()

    # Guard against extremely short inputs
    if len(document_text) < 50:
        return jsonify({"error": "Document is too short to analyze. Please paste more content."}), 400

    try:
        # Build the prompt with the user's document
        prompt = LEGAL_PROMPT.format(document_text=document_text)

        # Call Gemini
        response = model.generate_content(prompt)
        raw = response.text.strip()

        # Strip markdown fences if Gemini wraps with ```json ... ```
        if raw.startswith("```"):
            raw = raw.split("```")[1]
            if raw.lower().startswith("json"):
                raw = raw[4:]
            raw = raw.strip()

        # Parse the JSON Gemini returned
        result = json.loads(raw)

        # Ensure all four keys exist (fallback to empty values if missing)
        result.setdefault("summary", "No summary available.")
        result.setdefault("clauses", [])
        result.setdefault("risks", [])
        result.setdefault("advice", "No advice available.")

        return jsonify(result)

    except json.JSONDecodeError:
        # Gemini returned something that isn't valid JSON — return raw text as summary
        return jsonify({
            "summary": response.text,
            "clauses": [],
            "risks": [],
            "advice": "The AI response could not be parsed. Please try again."
        })

    except Exception as e:
        # Catch-all for API errors, quota issues, etc.
        return jsonify({"error": str(e)}), 500


# ── Health-check endpoint ────────────────────────────────────
@app.route("/", methods=["GET"])
def health():
    return jsonify({"status": "LegalLens AI backend is running ✅"})


# ── Start server ─────────────────────────────────────────────
if __name__ == "__main__":
    app.run(debug=True, port=5000)
