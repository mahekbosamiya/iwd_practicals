import { useEffect, useState } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';
import api from './services/api';
import './App.css';

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

export default function App() {
  const [text, setText] = useState('');
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);
  const [stats, setStats] = useState({ total: 0, labels: ['POSITIVE', 'NEGATIVE'], counts: [0, 0] });
  const [status, setStatus] = useState('Checking backend...');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [listening, setListening] = useState(false);

  const loadDashboardData = async () => {
    try {
      const [healthRes, histRes, statsRes] = await Promise.all([
        api.get('/health'),
        api.get('/predictions'),
        api.get('/stats'),
      ]);
      setStatus(healthRes.data.message);
      setHistory(histRes.data);
      setStats(statsRes.data);
    } catch {
      setStatus('Backend unavailable (check Flask & MongoDB)');
    }
  };

  useEffect(() => {
    loadDashboardData();
  }, []);

  const handleAnalyze = async (e) => {
    e.preventDefault();
    setError('');
    setResult(null);

    if (!text.trim()) {
      setError('Please enter or speak some text first.');
      return;
    }

    setLoading(true);
    try {
      const res = await api.post('/sentiment', { text });
      setResult(res.data);
      setText('');
      await loadDashboardData();
    } catch (err) {
      setError(err.response?.data?.error || 'Prediction request failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleVoiceInput = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setError('Web Speech API is not supported in this browser.');
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'en-IN';
    recognition.interimResults = false;

    recognition.onstart = () => setListening(true);
    recognition.onend = () => setListening(false);
    recognition.onerror = () => {
      setListening(false);
      setError('Could not capture voice input.');
    };
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setText(transcript);
    };

    recognition.start();
  };

  const chartData = {
    labels: stats.labels,
    datasets: [
      {
        label: 'Total Predictions',
        data: stats.counts,
        backgroundColor: ['#16a34a', '#dc2626'],
        borderRadius: 6,
      },
    ],
  };

  return (
    <div className="container">
      <header className="header">
        <h1>AI Sentiment Analysis Dashboard</h1>
        <span className="badge">{status}</span>
      </header>

      <div className="grid">
        <section className="card">
          <h2>Analyze Text</h2>
          <form onSubmit={handleAnalyze}>
            <textarea
              rows="4"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Type a review or use the microphone button..."
            />
            <div className="actions">
              <button type="submit" disabled={loading}>
                {loading ? 'Analyzing...' : 'Analyze Sentiment'}
              </button>
              <button type="button" className="secondary" onClick={handleVoiceInput}>
                {listening ? 'Listening...' : 'Voice Input'}
              </button>
            </div>
          </form>

          {error && <p className="error">{error}</p>}

          {result && (
            <div className={`result ${result.sentiment.toLowerCase()}`}>
              <strong>Sentiment:</strong> {result.sentiment} <br />
              <strong>Confidence:</strong> {(result.confidence * 100).toFixed(2)}%
            </div>
          )}
        </section>

        <section className="card">
          <h2>Sentiment Distribution (Total: {stats.total})</h2>
          <Bar data={chartData} options={{ responsive: true, plugins: { legend: { display: false } } }} />
        </section>
      </div>

      <section className="card">
        <h2>Recent Predictions (MongoDB)</h2>
        <table>
          <thead>
            <tr>
              <th>Input Text</th>
              <th>Sentiment</th>
              <th>Confidence</th>
            </tr>
          </thead>
          <tbody>
            {history.length === 0 ? (
              <tr>
                <td colSpan="3">No predictions saved yet.</td>
              </tr>
            ) : (
              history.map((item, idx) => (
                <tr key={idx}>
                  <td>{item.text}</td>
                  <td>
                    <span className={`pill ${item.sentiment.toLowerCase()}`}>
                      {item.sentiment}
                    </span>
                  </td>
                  <td>{(item.confidence * 100).toFixed(2)}%</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </section>
    </div>
  );
}
