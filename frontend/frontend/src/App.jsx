import { useEffect, useState } from 'react';
import axios from 'axios';

function App() {
  const [students, setStudents] = useState([]);
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(true);
  const [unemployment, setUnemployment] = useState('10.8');
  const [inflation, setInflation] = useState('1.4');

  useEffect(() => {
    axios.get('http://localhost:3001/students').then(res => {
      setStudents(res.data.slice(0, 50)); // First 50
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const predictRisk = async () => {
    try {
      const res = await axios.post('http://localhost:3001/predict', {
        unemployment_rate: parseFloat(unemployment),
        inflation_rate: parseFloat(inflation),
        marital_status: 1
      });
      setPrediction(res.data);
    } catch (e) {
      setPrediction({ prediction: 'Error', risk_score: e.message });
    }
  };

  if (loading) return <div className="p-12 text-3xl text-center">Loading students...</div>;

  return (
    <div style={{padding: '2rem', maxWidth: '1400px', margin: '0 auto'}}>
      <h1 style={{fontSize: '3rem', textAlign: 'center', background: 'linear-gradient(45deg, #667eea 0%, #764ba2 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'}}>
        🚨 Dropout Warning System
      </h1>

      {/* Stats */}
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr)', gap: '1rem', margin: '2rem 0'}}>
        <div style={{background: 'white', padding: '1.5rem', borderRadius: '1rem', boxShadow: '0 10px 25px rgba(0,0,0,0.1)'}}>
          <strong>Total: {students.length}</strong>
        </div>
        <div style={{background: '#fee2e2', color: '#dc2626', padding: '1.5rem', borderRadius: '1rem'}}>
          Dropouts: {students.filter(s => s.target === 'Dropout').length}
        </div>
        <div style={{background: '#d1fae5', color: '#059669', padding: '1.5rem', borderRadius: '1rem'}}>
          Graduates: {students.filter(s => s.target === 'Graduate').length}
        </div>
      </div>

      {/* Predict Form */}
      <div style={{background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white', padding: '2rem', borderRadius: '2rem', margin: '2rem 0'}}>
        <h2 style={{fontSize: '2rem', marginBottom: '1.5rem', textAlign: 'center'}}>🔮 Predict Next Student</h2>
        <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr auto', gap: '1rem', maxWidth: '600px'}}>
          <input 
            placeholder="Unemployment % (ex: 15)" 
            value={unemployment}
            onChange={e => setUnemployment(e.target.value)}
            style={{padding: '1rem', fontSize: '1.1rem', borderRadius: '0.5rem', border: 'none'}}
          />
          <input 
            placeholder="Inflation % (ex: 2.5)" 
            value={inflation}
            onChange={e => setInflation(e.target.value)}
            style={{padding: '1rem', fontSize: '1.1rem', borderRadius: '0.5rem', border: 'none'}}
          />
          <button 
            onClick={predictRisk}
            style={{
              background: 'white', color: '#667eea', padding: '1rem 2rem', 
              borderRadius: '0.5rem', border: 'none', fontWeight: 'bold', 
              fontSize: '1.1rem', cursor: 'pointer'
            }}
          >
            🚀 Predict
          </button>
        </div>
        {prediction && (
          <div style={{
            marginTop: '2rem', padding: '1.5rem', borderRadius: '1rem', 
            textAlign: 'center', fontSize: '1.5rem', fontWeight: 'bold',
            background: prediction.prediction === 'Dropout' ? '#fee2e2' : '#d1fae5',
            color: prediction.prediction === 'Dropout' ? '#dc2626' : '#059669'
          }}>
            {prediction.prediction} | Risk: {prediction.risk_score} | {prediction.action}
          </div>
        )}
      </div>

      {/* Table */}
      <div style={{background: 'white', borderRadius: '2rem', overflow: 'hidden', boxShadow: '0 20px 40px rgba(0,0,0,0.1)'}}>
        <div style={{padding: '2rem', background: '#f8fafc'}}>
          <h2 style={{fontSize: '2rem', margin: 0}}>📋 Students ({students.length})</h2>
        </div>
        <div style={{overflow: 'auto'}}>
          <table style={{width: '100%', borderCollapse: 'collapse'}}>
            <thead>
              <tr style={{background: 'linear-gradient(45deg, #667eea, #764ba2)', color: 'white'}}>
                <th style={{padding: '1rem 2rem', textAlign: 'left'}}>ID</th>
                <th style={{padding: '1rem 2rem', textAlign: 'left'}}>Marital</th>
                <th style={{padding: '1rem 2rem', textAlign: 'left'}}>Unemployment</th>
                <th style={{padding: '1rem 2rem', textAlign: 'left'}}>Target</th>
              </tr>
            </thead>
            <tbody>
              {students.map((s, i) => (
                <tr key={i} style={{borderBottom: '1px solid #eee'}}>
                  <td style={{padding: '1rem 2rem'}}>{s.id}</td>
                  <td style={{padding: '1rem 2rem'}}>{s.marital_status}</td>
                  <td style={{padding: '1rem 2rem'}}>{s.unemployment_rate}%</td>
                  <td style={{padding: '1rem 2rem', fontWeight: 'bold', color: s.target === 'Dropout' ? 'red' : 'green'}}>
                    {s.target}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default App;

