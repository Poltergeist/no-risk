import { useState, useMemo } from 'react'
import Background from './Background'
import './App.css'

function getParams() {
  const p = new URLSearchParams(window.location.search)
  return {
    risk: p.get('risk') || '',
    frac: p.get('frac') === '1',
  }
}

function setParams(risk, frac) {
  const url = new URL(window.location)
  if (risk) url.searchParams.set('risk', risk)
  else url.searchParams.delete('risk')
  if (frac) url.searchParams.set('frac', '1')
  else url.searchParams.delete('frac')
  window.history.replaceState(null, '', url)
}

function formatQty(q, frac) {
  if (!frac) return String(Math.floor(q))
  return q % 1 === 0 ? String(q) : q.toFixed(2)
}

const RISK_PRESETS = [5, 50, 500]

function App() {
  const defaults = useMemo(getParams, [])
  const [risk, setRisk] = useState(defaults.risk)
  const [frac, setFrac] = useState(defaults.frac)
  const [entry, setEntry] = useState('')
  const [stopLoss, setStopLoss] = useState('')
  const [toast, setToast] = useState(false)

  const updateRisk = (v) => {
    setRisk(v)
    setParams(v, frac)
  }

  const toggleFrac = () => {
    const next = !frac
    setFrac(next)
    setParams(risk, next)
  }

  const riskNum = parseFloat(risk)
  const entryNum = parseFloat(entry)
  const stopNum = parseFloat(stopLoss)

  const priceDiff = entryNum > 0 && stopNum > 0
    ? Math.abs(entryNum - stopNum)
    : null

  const quantity = riskNum > 0 && priceDiff && priceDiff > 0
    ? riskNum / priceDiff
    : null

  const displayQty = quantity !== null ? formatQty(quantity, frac) : null

  const copyQuantity = () => {
    if (displayQty === null) return
    navigator.clipboard.writeText(displayQty)
    setToast(true)
    setTimeout(() => setToast(false), 1500)
  }

  return (
    <>
    <Background />
    <div className={`toast${toast ? ' show' : ''}`}>Copied!</div>
    <div className="container">
      <h1>NO RISK</h1>

      <div className="risk-links">
        {RISK_PRESETS.map((r) => (
          <a
            key={r}
            href={`?risk=${r}`}
            className={riskNum === r ? 'active' : ''}
            onClick={(e) => {
              e.preventDefault()
              updateRisk(String(r))
            }}
          >
            ${r}
          </a>
        ))}
      </div>

      <div className="field">
        <label>Risk $</label>
        <input
          type="number"
          placeholder="50"
          value={risk}
          onChange={(e) => updateRisk(e.target.value)}
          step="any"
        />
      </div>

      <div className="field">
        <label>Entry</label>
        <input
          type="number"
          placeholder="100.00"
          value={entry}
          onChange={(e) => setEntry(e.target.value)}
          step="any"
        />
      </div>

      <div className="field">
        <label>Stop Loss</label>
        <input
          type="number"
          placeholder="95.00"
          value={stopLoss}
          onChange={(e) => setStopLoss(e.target.value)}
          step="any"
        />
      </div>

      <button
        className={`frac-toggle${frac ? ' active' : ''}`}
        onClick={toggleFrac}
        type="button"
      >
        {frac ? 'Fractional' : 'Whole'}
      </button>

      <div
        className={`result${quantity !== null ? ' visible' : ''}`}
        onClick={copyQuantity}
        style={{ cursor: quantity !== null ? 'pointer' : 'default' }}
      >
        <div className="result-label">Position Size</div>
        <div className="result-value">
          {displayQty ?? '—'}
        </div>
        <div className="result-detail">
          {quantity !== null
            ? `Risk: $${riskNum.toFixed(2)} | Per unit: $${priceDiff.toFixed(2)}`
            : '\u00A0'}
        </div>
      </div>
    </div>
    </>
  )
}

export default App
