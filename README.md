# EcoSync AI: Intelligent Sustainability & Carbon Optimization

EcoSync AI is a cutting-edge, full-stack prototype designed for smart campus resource management. It integrates machine learning analytics with a high-speed telemetry pipeline to monitor carbon footprints, grid energy, and server loads in real-time.

## 🚀 The Innovation: "Zero-Latency In-Memory Pipeline"
Unlike traditional prototypes that rely on disk-based databases, EcoSync AI utilizes an **In-Memory Telemetry Bypass**. This ensures:
- **Instantaneous Updates:** Data flows from ML engines to the UI in milliseconds.
- **System Stability:** Zero risk of database connection timeouts during live hackathon demos.
- **Offline Resilience:** The entire stack runs flawlessly without external internet dependencies.

## 🛠️ Technical Architecture
The system follows a decoupled three-tier decentralized architecture:
1. **AI/ML Microservice (Python/FastAPI):** Computes time-series predictive models and generates prescriptive mitigation rules.
2. **Intermediary Gateway (Node.js/Express):** Handles high-frequency data polling, structural parsing, and CORS-compliant routing.
3. **Client UI Dashboard (React.js):** Renders a responsive, high-impact visual grid with real-time state synchronization.

## 📂 Project Structure
- `backend-ml/`: Python source code, ML models, and FastAPI endpoints.
- `backend-node/`: Node.js server logic and intermediary data pipelines.
- `frontend-client/`: React.js source files, visual components, and dashboard styling.

## 🖥️ Getting Started
1. **Python Core:** Navigate to `backend-ml`, run `pip install -r requirements.txt` then `python main.py`.
2. **Node Server:** Navigate to `backend-node`, run `npm install` then `npm start`.
3. **React UI:** Navigate to `frontend-client`, run `npm install` then `npm start`.

---
*Developed for Bharat Academix CodeQuest | Prototype Module*