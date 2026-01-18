import { useState } from 'react'
import './App.css'

function App() {
  const [area, setArea] = useState<string>('10')
  const [curveNumber, setCurveNumber] = useState<string>('75')
  const [rainfall, setRainfall] = useState<string>('5')
  const [runoff, setRunoff] = useState<number | null>(null)

  // Simple TR-55 runoff calculation: Q = (P - 0.2S)^2 / (P + 0.8S)
  // where S = (1000/CN) - 10
  const calculateRunoff = () => {
    const P = parseFloat(rainfall)
    const CN = parseFloat(curveNumber)
    const A = parseFloat(area)

    if (isNaN(P) || isNaN(CN) || isNaN(A)) {
      alert('Please enter valid numbers')
      return
    }

    const S = (1000 / CN) - 10
    let Q = 0

    if (P > 0.2 * S) {
      Q = Math.pow(P - 0.2 * S, 2) / (P + 0.8 * S)
    }

    const runoffVolume = Q * A * 43560 / 12 // cubic feet
    setRunoff(runoffVolume)
  }

  return (
    <div className="app">
      <header className="header">
        <h1>🌊 StormFlow</h1>
        <p>TR-55 Stormwater Runoff Calculator</p>
      </header>

      <main className="main">
        <div className="card">
          <h2>Input Parameters</h2>

          <div className="input-group">
            <label>
              Drainage Area (acres)
              <input
                type="number"
                value={area}
                onChange={(e) => setArea(e.target.value)}
                step="0.1"
              />
            </label>
          </div>

          <div className="input-group">
            <label>
              Curve Number (CN)
              <input
                type="number"
                value={curveNumber}
                onChange={(e) => setCurveNumber(e.target.value)}
                min="1"
                max="100"
              />
            </label>
            <small>Typical values: 30-40 (forest), 60-75 (residential), 85-95 (urban)</small>
          </div>

          <div className="input-group">
            <label>
              Rainfall Depth (inches)
              <input
                type="number"
                value={rainfall}
                onChange={(e) => setRainfall(e.target.value)}
                step="0.1"
              />
            </label>
          </div>

          <button onClick={calculateRunoff} className="calculate-btn">
            Calculate Runoff
          </button>
        </div>

        {runoff !== null && (
          <div className="card results">
            <h2>Results</h2>
            <div className="result-item">
              <span className="result-label">Runoff Volume:</span>
              <span className="result-value">{runoff.toLocaleString()} ft³</span>
            </div>
            <div className="result-item">
              <span className="result-label">Runoff Volume:</span>
              <span className="result-value">{(runoff / 7.48).toLocaleString()} gallons</span>
            </div>
            <div className="result-item">
              <span className="result-label">Runoff Depth:</span>
              <span className="result-value">
                {((runoff * 12) / (parseFloat(area) * 43560)).toFixed(2)} inches
              </span>
            </div>
          </div>
        )}
      </main>

      <footer className="footer">
        <p>Based on NRCS TR-55 Urban Hydrology for Small Watersheds</p>
      </footer>
    </div>
  )
}

export default App
