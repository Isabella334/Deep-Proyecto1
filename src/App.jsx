import { useState } from "react";

export default function App() {
  const [sentText, setSentText] = useState("");
  const [seed, setSeed] = useState("");
  const [temperature, setTemperature] = useState(1.0);

  function analyze() {
    console.log("analyze() todavía no hace nada");
  }

  function generate() {
    console.log("generate() todavía no hace nada");
  }

  return (
    <div className="app">
      <style>{`
        :root {
          --bg: #0b0d10;
          --panel: #12151a;
          --border: #262c35;
          --text: #e7e9ec;
          --text-dim: #7d8590;
          --amber: #f3a53a;
        }
        * { box-sizing: border-box; }
        .app { min-height: 100%; background: var(--bg); color: var(--text); font-family: monospace; padding: 24px; }
        .title { font-size: 24px; margin-bottom: 4px; }
        .subtitle { color: var(--text-dim); font-size: 13px; margin-bottom: 24px; }
        .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; max-width: 1000px; }
        @media (max-width: 800px) { .grid { grid-template-columns: 1fr; } }
        .panel { background: var(--panel); border: 1px solid var(--border); padding: 18px; }
        .panel-title { font-weight: bold; margin-bottom: 14px; color: var(--amber); font-size: 14px; }
        label { display: block; font-size: 11px; color: var(--text-dim); margin-bottom: 4px; }
        textarea, input[type="text"] { width: 100%; background: var(--bg); border: 1px solid var(--border); color: var(--text); padding: 8px; font-family: monospace; margin-bottom: 10px; }
        button { background: transparent; border: 1px solid var(--amber); color: var(--amber); padding: 8px 14px; cursor: pointer; font-family: monospace; }
        .placeholder-box { margin-top: 14px; border: 1px dashed var(--border); padding: 14px; color: var(--text-dim); font-size: 12px; min-height: 60px; }
      `}</style>

      <h1 className="title">Transformer Inspector</h1>
      <p className="subtitle">Proyecto 1 · Semana 6 · Deep Learning</p>

      <div className="grid">
        <div className="panel">
          <div className="panel-title">PANEL 01 — Análisis de sentimiento</div>

          <label>Oración</label>
          <textarea
            rows={2}
            value={sentText}
            onChange={(e) => setSentText(e.target.value)}
            placeholder="Escribe una oración..."
          />
          <button onClick={analyze}>Analizar</button>

          <div className="placeholder-box">
            [ aquí va la predicción y el % de confianza ]
          </div>

          <div className="placeholder-box">
            [ aquí van los heatmaps de atención por cabeza ]
          </div>
        </div>

        <div className="panel">
          <div className="panel-title">PANEL 02 — Generación de texto</div>

          <label>Texto semilla</label>
          <input
            type="text"
            value={seed}
            onChange={(e) => setSeed(e.target.value)}
            placeholder="Escribe una semilla..."
          />

          <label>Temperatura: {temperature.toFixed(2)}</label>
          <input
            type="range"
            min="0.5"
            max="1.5"
            step="0.05"
            value={temperature}
            onChange={(e) => setTemperature(parseFloat(e.target.value))}
          />

          <div style={{ marginTop: 10 }}>
            <button onClick={generate}>Generar</button>
          </div>

          <div className="placeholder-box">
            [ aquí va el texto generado ]
          </div>

          <div className="placeholder-box">
            [ aquí va el heatmap de atención causal ]
          </div>
        </div>
      </div>
    </div>
  );
}