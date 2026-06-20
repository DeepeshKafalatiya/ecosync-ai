import React, { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchMetrics = async () => {
    try {
     const res = await axios.get('http://localhost:5000/api/v1/dashboard/overview');
      setDashboardData(res.data);
      setLoading(false);
    } catch (err) {
      console.error("Frontend failed to poll data pipe:", err);
    }
  };

  useEffect(() => {
    fetchMetrics();
    const interval = setInterval(fetchMetrics, 5000); // Polling every 5 seconds
    return () => clearInterval(interval);
  }, []);

  if (loading || !dashboardData) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', fontSize: '20px', color: '#10b981' }}>
        🔄 Synchronizing EcoSync AI Live Telemetry Streams...
      </div>
    );
  }

  const { liveData, recommendations } = dashboardData;

  return (
    <div style={{ padding: '30px', maxWidth: '1200px', margin: '0 auto' }}>
      {/* Top Brand Banner Header */}
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px', borderBottom: '1px solid #1f2937', paddingBottom: '20px' }}>
        <div>
          <h1 style={{ margin: 0, color: '#10b981', fontSize: '32px', fontWeight: '700' }}>EcoSync AI</h1>
          <p style={{ margin: '5px 0 0 0', color: '#9ca3af' }}>Bharat Academix CodeQuest Prototype Module</p>
        </div>
        <div style={{ background: '#111827', padding: '10px 20px', borderRadius: '8px', border: '1px solid #374151' }}>
          🟢 System Core: <span style={{ color: '#10b981', fontWeight: 'bold' }}>ONLINE</span>
        </div>
      </header>

      {/* Main High-Impact Metric Blocks Grid */}
      <main>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginBottom: '40px' }}>
          
          <div style={{ background: '#111827', padding: '25px', borderRadius: '12px', border: '1px solid #374151', textAlign: 'center' }}>
            <h3 style={{ margin: '0 0 10px 0', color: '#9ca3af', fontSize: '14px', textTransform: 'uppercase' }}>Current Carbon Index</h3>
            <p style={{ margin: 0, fontSize: '48px', fontWeight: '700', color: liveData.carbonIndex > 75 ? '#ef4444' : '#f59e0b' }}>{liveData.carbonIndex} <span style={{ fontSize: '18px', color: '#9ca3af' }}>CO₂e</span></p>
          </div>

          <div style={{ background: '#111827', padding: '25px', borderRadius: '12px', border: '1px solid #374151', textAlign: 'center' }}>
            <h3 style={{ margin: '0 0 10px 0', color: '#9ca3af', fontSize: '14px', textTransform: 'uppercase' }}>Grid Energy Consumption</h3>
            <p style={{ margin: 0, fontSize: '48px', fontWeight: '700', color: '#10b981' }}>{liveData.energyKwh} <span style={{ fontSize: '18px', color: '#9ca3af' }}>kWh</span></p>
          </div>

          <div style={{ background: '#111827', padding: '25px', borderRadius: '12px', border: '1px solid #374151', textAlign: 'center' }}>
            <h3 style={{ margin: '0 0 10px 0', color: '#9ca3af', fontSize: '14px', textTransform: 'uppercase' }}>Server Cluster Load</h3>
            <p style={{ margin: 0, fontSize: '48px', fontWeight: '700', color: '#3b82f6' }}>{liveData.serverLoadPct}<span style={{ fontSize: '28px' }}>%</span></p>
          </div>

          <div style={{ background: '#111827', padding: '25px', borderRadius: '12px', border: '1px solid #374151', textAlign: 'center' }}>
            <h3 style={{ margin: '0 0 10px 0', color: '#9ca3af', fontSize: '14px', textTransform: 'uppercase' }}>Operational Solid Waste</h3>
            <p style={{ margin: 0, fontSize: '48px', fontWeight: '700', color: '#a855f7' }}>{liveData.wasteKg} <span style={{ fontSize: '18px', color: '#9ca3af' }}>kg</span></p>
          </div>

        </div>

        {/* AI Recommendations Console Module */}
        <section style={{ background: '#111827', padding: '30px', borderRadius: '12px', border: '1px solid #374151' }}>
          <h2 style={{ marginTop: 0, marginBottom: '20px', color: '#10b981', fontSize: '22px' }}>💡 EcoSync Prescriptive AI Prescriptions</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
           {recommendations.map((rec, idx) => (
              <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#1f2937', padding: '20px', borderRadius: '8px', borderLeft: `6px solid ${rec.type === 'Critical' ? '#ef4444' : rec.type === 'Warning' ? '#f59e0b' : '#10b981'}` }}>
                <div>
                  <strong style={{ color: '#fff', fontSize: '16px', display: 'block', marginBottom: '5px' }}>[{rec.type}] Mitigation Alert</strong>
                  <span style={{ color: '#d1d5db', fontSize: '14px' }}>{rec.message}</span>
                </div>
                <div style={{ background: '#059669', color: '#fff', padding: '6px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: 'bold', whiteSpace: 'nowrap' }}>
                  {rec.estimated_saving}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;