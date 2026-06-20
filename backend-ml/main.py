from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import random
from model import EcoSyncPredictor

app = FastAPI(title="EcoSync AI - Core Engine")

# Permitting cross-origin requests for local communication
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

predictor = EcoSyncPredictor()

@app.get("/api/v1/sustainability/metrics")
async def get_current_metrics():
    current_index = random.randint(65, 88)
    predictions = predictor.predict_next_24h()
    recommendations = predictor.generate_recommendations(current_index, predictions)
    
    return {
        "status": "success",
        "current_carbon_index": current_index,
        "metrics": {
            "energy_consumption_kwh": random.randint(120, 250),
            "server_cluster_load_pct": random.randint(45, 90),
            "waste_generation_kg": random.randint(15, 45)
        },
        "forecast_24h": predictions,
        "ai_recommendations": recommendations
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="127.0.0.1", port=8000, reload=True)