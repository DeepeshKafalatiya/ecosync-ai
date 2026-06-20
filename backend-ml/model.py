import numpy as np
import pandas as pd
from sklearn.linear_model import LinearRegression
import datetime

class EcoSyncPredictor:
    def __init__(self):
        self.model = LinearRegression()
        self._train_dummy_model()

    def _train_dummy_model(self):
        # Simulating baseline historic consumption patterns (Hour of day vs Carbon Emission in kg CO2e)
        X = np.array([[i] for i in range(24)])
        # Creating a standard curve with peak emissions during working hours (10 AM to 5 PM)
        y = np.array([12 + 5 * np.sin(i / 3.8) + np.random.normal(0, 0.5) for i in range(24)])
        self.model.fit(X, y)

    def predict_next_24h(self):
        predictions = []
        current_hour = datetime.datetime.now().hour
        
        for i in range(24):
            target_hour = (current_hour + i) % 24
            base_pred = self.model.predict([[target_hour]])[0]
            
            # Adding simulation spikes for localized operational cycles
            if 10 <= target_hour <= 16:
                base_pred += np.random.uniform(2.5, 4.0)  # Peak server/HVAC loads
                
            predictions.append({
                "hour": f"{target_hour:02d}:00",
                "carbon_output": round(max(0.0, base_pred), 2)
            })
            
        return predictions

    def generate_recommendations(self, current_index, predictions):
        recommendations = []
        max_spike = max(predictions, key=lambda x: x["carbon_output"])
        
        if current_index > 75:
            recommendations.append({
                "type": "Critical",
                "message": "Current Carbon Index is high. Shift high-compute background server batch tasks to off-peak hours (11 PM - 5 AM).",
                "estimated_saving": "12% reduction"
            })
        
        if max_spike["carbon_output"] > 15.0:
            recommendations.append({
                "type": "Warning",
                "message": f"Predicted peak emission spike identified at {max_spike['hour']}. Pre-cool physical rooms or optimize campus smart grid schedules.",
                "estimated_saving": "8% reduction"
            })
            
        if len(recommendations) == 0:
            recommendations.append({
                "type": "Info",
                "message": "All operational metrics within sustainable boundaries. Maintaining optimal footprint status.",
                "estimated_saving": "0% change"
            })
            
        return recommendations