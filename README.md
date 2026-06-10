# BharatBuzz 🇮🇳
**समाचार हर पल** — Your one-stop news hub for India and the world.

---

## Project Structure

```
bharatbuzz/
├── backend/
│   ├── server.js        ← Express API server with all news data
│   └── package.json     ← Backend dependencies
├── frontend/
│   ├── index.html       ← Main HTML page
│   ├── css/
│   │   └── style.css    ← All styles
│   └── js/
│       └── app.js       ← Frontend logic (fetch + render)
└── README.md
```

---

## How to Run in VS Code

### Step 1 – Open the project
Open VS Code, then go to **File → Open Folder** and select the `bharatbuzz` folder.

---

### Step 2 – Start the Backend

Open the **integrated terminal** in VS Code (`Ctrl + `` ` ``  or  View → Terminal).

```bash
cd backend
npm install
node server.js
```

You should see:
```
BharatBuzz backend running at http://localhost:5000
```

Leave this terminal running.

---

### Step 3 – Open the Frontend

**Option A – Live Server (recommended)**
1. Install the **Live Server** extension in VS Code (by Ritwick Dey).
2. Right-click on `frontend/index.html`
3. Click **"Open with Live Server"**
4. Your browser opens at `http://127.0.0.1:5500`

**Option B – Just open the file**
1. Navigate to `frontend/index.html` in VS Code Explorer.
2. Right-click → **"Reveal in File Explorer"**
3. Double-click `index.html` to open in your browser.

> ⚠️ If you open the file directly (not via Live Server), the backend API call may fail due to CORS on some browsers. The app will automatically fall back to built-in news data so it still works.

---

## Features

- 📰 **5 news categories** – India, World, Sports, Technology, Business
- 🔴 **Breaking news ticker** with live scrolling headlines
- 🖼 **Hero + grid layout** with article cards
- 🔍 **Search bar** to filter articles by keyword
- 📖 **Modal popup** to read article summaries
- 📱 **Responsive** – works on mobile too
- 🔌 **Fallback mode** – works even if backend is offline

---

## Tech Stack

| Layer    | Tech              |
|----------|-------------------|
| Frontend | HTML, CSS, JS (vanilla) |
| Backend  | Node.js + Express |
| Data     | Hardcoded JSON (real news, June 2026) |

---

## News Sources Used
- NewsOnAir (Government of India)
- BCCI
- Reuters
- Entrackr
- ANI
- IBEF

---

Made with ❤️ as a student project.
