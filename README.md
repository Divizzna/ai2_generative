# ⚖️ LegalLens AI

> Simplify complex legal documents into clear, accessible guidance — powered by Google Gemini.

---

## Project Structure

```
generative_ai_legal/
│
├── frontend/
│   ├── index.html      ← UI: textarea, file upload, result cards
│   ├── style.css       ← Dark editorial styling
│   └── script.js       ← Fetch calls to backend, render results
│
├── backend/
│   └── app.py          ← Flask server + Gemini API integration
│
└── README.md
```

---

## ⚡ Quick Start (3 steps)

### 1. Install backend dependencies

```bash
pip install flask flask-cors google-generativeai
```

### 2. Add your Gemini API Key

Open `backend/app.py` and replace:

```python
GEMINI_API_KEY = "YOUR_GEMINI_API_KEY_HERE"
```

👉 Get a free key at: https://aistudio.google.com/app/apikey

### 3. Run the backend

```bash
cd backend
python app.py
```

You should see:
```
 * Running on http://127.0.0.1:5000
```

### 4. Open the frontend

Just open `frontend/index.html` in your browser.
(Double-click the file, or drag it into Chrome/Firefox.)

No build step needed — it's plain HTML/CSS/JS.

---

## Features

| Feature | Details |
|---|---|
| Paste text | Large textarea for pasting legal content |
| Upload file | Upload a `.txt` file — auto-fills the textarea |
| AI Analysis | Powered by Gemini 1.5 Flash |
| Summary | Plain-English overview |
| Key Clauses | Important terms explained simply |
| Risk Warnings | One-sided or risky terms flagged |
| Final Advice | Practical next steps |
| Responsive | Works on desktop and mobile |

---

## API Endpoint

**POST** `http://localhost:5000/analyze`

**Request body:**
```json
{ "text": "YOUR LEGAL DOCUMENT TEXT HERE" }
```

**Response:**
```json
{
  "summary": "This is a 12-month rental agreement...",
  "clauses": [
    "Rent: $1,500/month due on the 1st...",
    "Security deposit: 2 months, returned within 30 days..."
  ],
  "risks": [
    "Landlord can enter the property with only 24 hours notice...",
    "Tenant is responsible for ALL repairs regardless of cause..."
  ],
  "advice": "Before signing, negotiate the entry notice clause..."
}
```

---

## 🧪 Sample Legal Text for Testing

Copy and paste this into the app to test it:

```
RESIDENTIAL LEASE AGREEMENT

This Lease Agreement ("Agreement") is entered into as of January 1, 2025, between 
John Smith ("Landlord") and Jane Doe ("Tenant").

1. PROPERTY: Landlord agrees to lease to Tenant the property located at 123 Main Street, 
   Apartment 4B, for residential purposes only.

2. TERM: The lease term shall commence on February 1, 2025, and shall terminate on 
   January 31, 2026 ("Lease Term"). This Agreement shall automatically renew on a 
   month-to-month basis unless either party provides 60 days written notice of termination.

3. RENT: Tenant agrees to pay $2,200 per month as rent, due on the 1st day of each month. 
   A late fee of $150 shall be assessed for any payment received after the 5th of the month. 
   Rent shall be paid via bank transfer only.

4. SECURITY DEPOSIT: Tenant shall pay a security deposit of $4,400 upon signing. 
   The Landlord may withhold the deposit for any damages beyond normal wear and tear, 
   unpaid rent, or cleaning fees, at the Landlord's sole discretion.

5. ENTRY: Landlord reserves the right to enter the premises at any time with 24 hours 
   notice for inspection, repairs, or showing the property to prospective tenants or buyers.

6. MAINTENANCE: Tenant is solely responsible for all repairs and maintenance, including 
   but not limited to plumbing, electrical, and appliance issues, regardless of cause.

7. SUBLETTING: Tenant may not sublet the property or any portion thereof without prior 
   written consent of the Landlord, which may be withheld at the Landlord's sole discretion.

8. TERMINATION: If Tenant wishes to terminate this Agreement before the end of the Lease 
   Term, Tenant shall be liable for rent for the remainder of the term or until the unit 
   is re-rented, whichever occurs first, plus a $1,000 early termination fee.

9. GOVERNING LAW: This Agreement shall be governed by the laws of the State of California.
```

---

## Tech Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript (no frameworks)
- **Backend**: Python 3, Flask, Flask-CORS
- **AI**: Google Gemini 1.5 Flash (`google-generativeai` SDK)

---

## Troubleshooting

| Problem | Fix |
|---|---|
| "Cannot reach the backend" | Make sure `python app.py` is running |
| `CORS error` in browser console | Flask-CORS is installed and `CORS(app)` is in app.py |
| `400 Bad Request` | Document text is too short (min 50 characters) |
| `Invalid API key` | Double-check your key in `app.py` |
| Gemini response not JSON | The model occasionally wraps with backticks — handled automatically |

---

*LegalLens AI is a hackathon prototype and does not constitute professional legal advice.*
