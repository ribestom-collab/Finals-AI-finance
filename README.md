# UniWell AI - Final Research Project (Finance & AI)

Welcome to the **UniWell AI** interactive project dashboard (Group 4). 
This web application functions as both an **oral presentation platform** (replacing traditional static slide decks) and a **live simulation sandbox (Live Demo)** for our chatbot.

---

## 🚀 How to Run the Application

You can open the dashboard in two simple ways:

### Option 1: Direct Double-Click (No Install)
1. Double-click the [index.html](file:///C:/Users/ribes/.gemini/antigravity/scratch/finals%20group%20ai%20in%20finance/index.html) file inside your Windows Explorer.
2. It will launch directly in your default web browser (Chrome, Edge, or Firefox).

### Option 2: Local HTTP Server (Recommended for smooth rendering)
If you prefer running a local server:
- **Using Python:**
  Open a terminal inside this directory and run:
  ```bash
  python -m http.server 8000
  ```
  Then, navigate your browser to [http://localhost:8000](http://localhost:8000).

- **Using NPM / Node.js:**
  ```bash
  npx http-server -p 8000
  ```
  Then, navigate your browser to [http://localhost:8000](http://localhost:8000).

---

## 🎯 Dashboard Tabs & Features

The application is structured as a modern Single-Page Application (SPA) dashboard containing 6 main panels:

1. **Oral Presentation:** A slide-deck viewer covering the research cycle: Introduction, Literature Review, System Architecture, Dialogue Pipeline, Expected Results, Conclusions, and References.
2. **Business Model Canvas (BMC):** An interactive 9-box canvas. Click on any block to open detail cards mapping our B2B SaaS licensing operations.
3. **System Architecture:** An interactive SVG workflow chart detailing input data flows. Hover or click nodes to check technical components (Frontend, safety classifiers, Gemini LLM, encrypted databases, escalation APIs).
4. **Live Chatbot Demo:** The live mock simulator for UniWell AI.
   - **Quick Action Chips:** Click pre-coded prompts (e.g. Exam Stress, Solitude, Counseling Booking) to see instant replies.
   - **Crisis Identification:** Entering suicidal keywords triggers the Emergency Escalation Modal immediately.
   - **NLP Telemetry Panel:** The right-hand sidebar displays real-time sentiment analysis and safety checks.
5. **Mood Analytics:** Weekly charts integrated with Chart.js. Log your daily mood to update your well-being analytics instantly.
6. **Academic References:** A clean reference card deck showing 7 clinical sources backing our research.

---

## 👥 Team Members

* **Htat Htat Aung Lin (711437124)** - MBA in Finance
* **Tom Ribes (711337139)** - MBA in Finance

**Course:** AI in Finance & Quantitative Analysis  
**Instructor:** Dr. Min-Yuh Day  
**Institution:** National Taiwan University (NTU)
