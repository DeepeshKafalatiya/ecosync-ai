const express = require('express');
const cors = require('cors');
const axios = require('axios');

const app = express();
app.use(cors());
app.use(express.json());

console.log('✅ EcoSync local framework bypass initialized (No DB required).');

// Endpoint to handle dashboard pipeline directly
app.get('/api/v1/dashboard/overview', async (req, res) => {
  try {
    // Ingesting telemetry streams from the running Python ML Microservice
    const mlResponse = await axios.get('http://127.0.0.1:8000/api/v1/sustainability/metrics');
    const data = mlResponse.data;

    // Creating a virtual structural simulation response object
    const simulatedLogEntry = {
      _id: "mock_id_" + Math.random().toString(36).substr(2, 9),
      timestamp: new Date(),
      carbonIndex: data.current_carbon_index,
      energyKwh: data.metrics.energy_consumption_kwh,
      serverLoadPct: data.metrics.server_cluster_load_pct,
      wasteKg: data.metrics.waste_generation_kg
    };

    // Returning fully parsed structural packet to the front-end layout
    res.status(200).json({
      status: "success",
      liveData: simulatedLogEntry,
      forecast24h: data.forecast_24h,
      recommendations: data.ai_recommendations
    });
  } catch (error) {
    console.error("Communication with Python backend failed:", error.message);
    res.status(500).json({ status: "error", message: "Python AI microservice offline." });
  }
});

const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Node System Core Coordinating on port http://127.0.0.1:${PORT}`));