import { useState, useEffect, useCallback } from "react";

// ─── TIPOS ────────────────────────────────────────────────────────────────────
// UnidadeVelocidade: Mb | MB | GB | GiB | Gb
// UnidadeTamanho: MB | GB | MiB | GiB

// ─── UTILS: CONVERSÕES ────────────────────────────────────────────────────────
const BITS_POR_BYTE = 8;
const DECIMAL_KILO = 1000;
const BINARIO_KILO = 1024;

// Converte QUALQUER unidade para bits
function paraBits(valor, unidade) {
  switch (unidade) {
    case "b":    return valor;
    case "Kb":   return valor * 1e3;
    case "Mb":   return valor * 1e6;
    case "Gb":   return valor * 1e9;
    case "Tb":   return valor * 1e12;
    case "B":    return valor * BITS_POR_BYTE;
    case "KB":   return valor * 1e3 * BITS_POR_BYTE;
    case "MB":   return valor * 1e6 * BITS_POR_BYTE;
    case "GB":   return valor * 1e9 * BITS_POR_BYTE;
    case "TB":   return valor * 1e12 * BITS_POR_BYTE;
    case "KiB":  return valor * 1024 * BITS_POR_BYTE;
    case "MiB":  return valor * 1024 ** 2 * BITS_POR_BYTE;
    case "GiB":  return valor * 1024 ** 3 * BITS_POR_BYTE;
    case "TiB":  return valor * 1024 ** 4 * BITS_POR_BYTE;
    default:     return valor;
  }
}

function bitsParaUnidade(bits, unidade) {
  switch (unidade) {
    case "b":    return bits;
    case "Kb":   return bits / 1e3;
    case "Mb":   return bits / 1e6;
    case "Gb":   return bits / 1e9;
    case "Tb":   return bits / 1e12;
    case "B":    return bits / BITS_POR_BYTE;
    case "KB":   return bits / (1e3 * BITS_POR_BYTE);
    case "MB":   return bits / (1e6 * BITS_POR_BYTE);
    case "GB":   return bits / (1e9 * BITS_POR_BYTE);
    case "TB":   return bits / (1e12 * BITS_POR_BYTE);
    case "KiB":  return bits / (1024 * BITS_POR_BYTE);
    case "MiB":  return bits / (1024 ** 2 * BITS_POR_BYTE);
    case "GiB":  return bits / (1024 ** 3 * BITS_POR_BYTE);
    case "TiB":  return bits / (1024 ** 4 * BITS_POR_BYTE);
    default:     return bits;
  }
}

function fmt(n, decimais = 4) {
  if (n === 0) return "0";
  if (n >= 1) return parseFloat(n.toFixed(decimais)).toLocaleString("pt-BR");
  return parseFloat(n.toFixed(6)).toLocaleString("pt-BR");
}

function calcularTempo(tamanhoMB, velocidadeMbps) {
  const velocidadeMBs = velocidadeMbps / 8;
  const segundos = tamanhoMB / velocidadeMBs;
  if (!isFinite(segundos) || segundos <= 0) return null;
  const h = Math.floor(segundos / 3600);
  const m = Math.floor((segundos % 3600) / 60);
  const s = Math.round(segundos % 60);
  return { segundos, h, m, s };
}

function formatarTempo({ h, m, s }) {
  const partes = [];
  if (h > 0) partes.push(`${h}h`);
  if (m > 0) partes.push(`${m}min`);
  if (s > 0 || partes.length === 0) partes.push(`${s}s`);
  return partes.join(" ");
}

function analogia(segundos) {
  if (segundos < 5) return "☕ Menos que um gole de café";
  if (segundos < 30) return "🎵 Uma faixa de música";
  if (segundos < 120) return "🚿 Um banho rápido";
  if (segundos < 600) return "☕ Tempo de fazer um café";
  if (segundos < 1800) return "📺 Um episódio de série";
  if (segundos < 3600) return "🎬 Metade de um filme";
  if (segundos < 7200) return "🎬 Um filme completo";
  if (segundos < 28800) return "😴 Algumas horas";
  return "🌙 Uma noite inteira";
}

// ─── COMPONENTE: CONVERSOR ────────────────────────────────────────────────────
const UNIDADES = ["Mb","MB","Gb","GB","MiB","GiB","Kb","KB","TB","TiB","b","B"];

function Conversor() {
  const [valor, setValor] = useState("600");
  const [unidade, setUnidade] = useState("Mb");

  const bits = paraBits(parseFloat(valor) || 0, unidade);

  const mkt = {
    bits:  fmt(bits / 1e6) + " Mb",
    bytes: fmt(bits / 8 / 1e3 / 1e3) + " MB",
    kbytes:fmt(bits / 8 / 1e3) + " KB",
    gbytes:fmt(bits / 8 / 1e9) + " GB",
    tbytes:fmt(bits / 8 / 1e12) + " TB",
  };

  const real = {
    bits:  fmt(bits / 1e6) + " Mb",
    bytes: fmt(bits / 8 / 1024 / 1024) + " MiB",
    kbytes:fmt(bits / 8 / 1024) + " KiB",
    gbytes:fmt(bits / 8 / 1024**3) + " GiB",
    tbytes:fmt(bits / 8 / 1024**4) + " TiB",
  };

  return (
    <div className="conversor">
      <div className="input-row">
        <div className="input-group">
          <label>VALOR</label>
          <input
            type="number"
            value={valor}
            onChange={e => setValor(e.target.value)}
            placeholder="Ex: 600"
          />
        </div>
        <div className="input-group">
          <label>UNIDADE</label>
          <select value={unidade} onChange={e => setUnidade(e.target.value)}>
            {UNIDADES.map(u => <option key={u}>{u}</option>)}
          </select>
        </div>
      </div>

      <div className="cards-grid">
        <div className="card card-mkt">
          <div className="card-header">
            <span className="badge badge-mkt">MARKETING</span>
            <span className="card-sub">Decimal · Base 10</span>
          </div>
          <div className="card-body">
            <Row label="Kilobytes" val={mkt.kbytes} />
            <Row label="Megabytes" val={mkt.bytes} highlight />
            <Row label="Gigabytes" val={mkt.gbytes} />
            <Row label="Terabytes" val={mkt.tbytes} />
          </div>
          <div className="card-note">HD 1TB real = ~931 GiB no Windows</div>
        </div>
        <div className="card card-real">
          <div className="card-header">
            <span className="badge badge-real">WINDOWS / REAL</span>
            <span className="card-sub">Binário · Base 2</span>
          </div>
          <div className="card-body">
            <Row label="Kibibytes" val={real.kbytes} />
            <Row label="Mebibytes" val={real.bytes} highlight />
            <Row label="Gibibytes" val={real.gbytes} />
            <Row label="Tebibytes" val={real.tbytes} />
          </div>
          <div className="card-note">1 GiB = 1.073.741.824 bytes (não 1 bilhão)</div>
        </div>
      </div>

      <div className="tip-box">
        <span className="tip-icon">⚡</span>
        <span>
          <b>600 Mbps</b> contratados = <b>75 MB/s</b> real de download · 1 byte = 8 bits
        </span>
      </div>
    </div>
  );
}

function Row({ label, val, highlight }) {
  return (
    <div className={`row ${highlight ? "row-hl" : ""}`}>
      <span className="row-label">{label}</span>
      <span className="row-val">{val}</span>
    </div>
  );
}

// ─── COMPONENTE: DOWNLOAD ────────────────────────────────────────────────────
function Download() {
  const [velocidade, setVelocidade] = useState("600");
  const [tamanho, setTamanho] = useState("50");
  const [unidade, setUnidade] = useState("GB");

  const mbps = parseFloat(velocidade) || 0;
  const tam = parseFloat(tamanho) || 0;
  const tamMB = unidade === "GB" ? tam * 1000 : tam;

  const mbsReal = mbps / 8;
  const tempo = calcularTempo(tamMB, mbps);

  return (
    <div className="download">
      <div className="input-row">
        <div className="input-group">
          <label>SUA INTERNET</label>
          <div className="input-suffix">
            <input type="number" value={velocidade} onChange={e => setVelocidade(e.target.value)} />
            <span>Mbps</span>
          </div>
        </div>
        <div className="input-group">
          <label>TAMANHO DO ARQUIVO</label>
          <div className="input-suffix">
            <input type="number" value={tamanho} onChange={e => setTamanho(e.target.value)} />
            <select value={unidade} onChange={e => setUnidade(e.target.value)}>
              <option>MB</option>
              <option>GB</option>
            </select>
          </div>
        </div>
      </div>

      <div className="result-panel">
        <div className="result-speed">
          <div className="result-label">VELOCIDADE REAL DE DOWNLOAD</div>
          <div className="result-big">
            {fmt(mbsReal, 1)} <span className="result-unit">MB/s</span>
          </div>
          <div className="result-formula">{mbps} ÷ 8 = {fmt(mbsReal, 2)} MB/s</div>
        </div>

        {tempo ? (
          <div className="result-time">
            <div className="result-label">TEMPO ESTIMADO</div>
            <div className="result-big">{formatarTempo(tempo)}</div>
            <div className="result-analogy">{analogia(tempo.segundos)}</div>
          </div>
        ) : (
          <div className="result-time result-empty">
            Preencha os campos acima
          </div>
        )}
      </div>

      <div className="tip-box">
        <span className="tip-icon">💡</span>
        <span>Velocidade real pode ser <b>10–30% menor</b> por overhead de protocolo, distância do roteador e outros fatores.</span>
      </div>
    </div>
  );
}

// ─── COMPONENTE: EXEMPLOS ─────────────────────────────────────────────────────
const EXEMPLOS = [
  { icon: "🎬", nome: "Filme HD", tamanho: 1500, unidade: "MB", desc: "1,5 GB · qualidade 1080p" },
  { icon: "🎥", nome: "Filme 4K", tamanho: 30, unidade: "GB", desc: "30 GB · UHD com HDR" },
  { icon: "🎮", nome: "Jogo AAA", tamanho: 50, unidade: "GB", desc: "50 GB · típico de 2023+" },
  { icon: "🎮", nome: "Jogo Indie", tamanho: 2, unidade: "GB", desc: "2 GB · como Hollow Knight" },
  { icon: "🎵", nome: "Música MP3", tamanho: 5, unidade: "MB", desc: "5 MB · 320 kbps" },
  { icon: "📱", nome: "App Mobile", tamanho: 200, unidade: "MB", desc: "200 MB · app grande" },
  { icon: "📸", nome: "Foto RAW", tamanho: 25, unidade: "MB", desc: "25 MB · câmera profissional" },
  { icon: "💾", nome: "Backup 1TB", tamanho: 1000, unidade: "GB", desc: "1 TB · HD completo" },
];

function Exemplos() {
  const [velocidade, setVelocidade] = useState("600");
  const [selecionado, setSelecionado] = useState(null);

  const mbps = parseFloat(velocidade) || 0;

  function calcular(ex) {
    const tamMB = ex.unidade === "GB" ? ex.tamanho * 1000 : ex.tamanho;
    return calcularTempo(tamMB, mbps);
  }

  return (
    <div className="exemplos">
      <div className="exemplos-header">
        <div className="input-group input-group-inline">
          <label>SUA INTERNET</label>
          <div className="input-suffix">
            <input type="number" value={velocidade} onChange={e => setVelocidade(e.target.value)} />
            <span>Mbps</span>
          </div>
        </div>
      </div>

      <div className="exemplos-grid">
        {EXEMPLOS.map((ex, i) => {
          const tempo = calcular(ex);
          const ativo = selecionado === i;
          return (
            <button
              key={i}
              className={`exemplo-card ${ativo ? "ativo" : ""}`}
              onClick={() => setSelecionado(ativo ? null : i)}
            >
              <div className="ex-icon">{ex.icon}</div>
              <div className="ex-nome">{ex.nome}</div>
              <div className="ex-desc">{ex.desc}</div>
              <div className="ex-tempo">
                {tempo ? formatarTempo(tempo) : "—"}
              </div>
            </button>
          );
        })}
      </div>

      <div className="tip-box">
        <span className="tip-icon">🔢</span>
        <span>Tempos calculados em velocidade máxima · Na prática, espere 15–30% a mais.</span>
      </div>
    </div>
  );
}

// ─── APP PRINCIPAL ────────────────────────────────────────────────────────────
const ABAS = [
  { id: "conversor", label: "⇄ CONVERSOR" },
  { id: "download",  label: "↓ DOWNLOAD" },
  { id: "exemplos",  label: "⊞ EXEMPLOS" },
];

export default function App() {
  const [aba, setAba] = useState("conversor");

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@400;600;700&family=JetBrains+Mono:wght@400;700&family=Barlow:wght@400;500&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        :root {
          --bg:       #080c14;
          --bg2:      #0d1220;
          --bg3:      #111827;
          --border:   #1e2d47;
          --mkt:      #2563eb;
          --mkt-glow: #3b82f6;
          --real:     #7c3aed;
          --real-glow:#a78bfa;
          --accent:   #0ea5e9;
          --text:     #e2e8f0;
          --muted:    #64748b;
          --success:  #10b981;
          --font-display: 'Rajdhani', sans-serif;
          --font-mono:    'JetBrains Mono', monospace;
          --font-body:    'Barlow', sans-serif;
        }

        body {
          background: var(--bg);
          color: var(--text);
          font-family: var(--font-body);
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: flex-start;
          background-image:
            radial-gradient(ellipse 80% 50% at 20% 0%, rgba(37,99,235,0.08) 0%, transparent 60%),
            radial-gradient(ellipse 60% 40% at 80% 100%, rgba(124,58,237,0.08) 0%, transparent 60%);
        }

        .app {
          max-width: 800px;
          margin: 0 auto;
          padding: 0 16px 64px;
        }

        /* HEADER */
        .header {
          text-align: center;
          padding: 40px 0 32px;
          position: relative;
        }
        .logo {
          font-family: var(--font-display);
          font-size: clamp(2.4rem, 8vw, 4rem);
          font-weight: 700;
          letter-spacing: 0.12em;
          background: linear-gradient(135deg, var(--mkt-glow), var(--accent), var(--real-glow));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          line-height: 1;
          margin-bottom: 6px;
        }
        .tagline {
          font-family: var(--font-mono);
          font-size: 0.7rem;
          color: var(--muted);
          letter-spacing: 0.2em;
          text-transform: uppercase;
        }
        .scan-line {
          width: 100%;
          height: 1px;
          background: linear-gradient(90deg, transparent, var(--mkt-glow), var(--real-glow), transparent);
          margin-top: 24px;
          opacity: 0.4;
        }

        /* ABAS */
        .abas {
          display: flex;
          gap: 4px;
          margin-bottom: 28px;
          background: var(--bg2);
          border: 1px solid var(--border);
          border-radius: 10px;
          padding: 4px;
        }
        .aba-btn {
          flex: 1;
          background: none;
          border: none;
          color: var(--muted);
          font-family: var(--font-display);
          font-size: 0.9rem;
          font-weight: 600;
          letter-spacing: 0.05em;
          padding: 10px 8px;
          border-radius: 7px;
          cursor: pointer;
          transition: all 0.2s;
        }
        .aba-btn:hover { color: var(--text); background: var(--bg3); }
        .aba-btn.ativa {
          background: linear-gradient(135deg, rgba(37,99,235,0.25), rgba(124,58,237,0.25));
          color: #fff;
          border: 1px solid rgba(59,130,246,0.3);
        }

        /* INPUTS */
        .input-row {
          display: flex;
          gap: 16px;
          margin-bottom: 24px;
          flex-wrap: wrap;
        }
        .input-group {
          flex: 1;
          min-width: 140px;
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .input-group label {
          font-family: var(--font-mono);
          font-size: 0.65rem;
          color: var(--muted);
          letter-spacing: 0.15em;
        }
        input[type="number"], select {
          background: var(--bg2);
          border: 1px solid var(--border);
          border-radius: 8px;
          color: var(--text);
          font-family: var(--font-mono);
          font-size: 1.1rem;
          padding: 10px 14px;
          width: 100%;
          outline: none;
          transition: border-color 0.2s, box-shadow 0.2s;
        }
        input[type="number"]:focus, select:focus {
          border-color: var(--accent);
          box-shadow: 0 0 0 2px rgba(14,165,233,0.15);
        }
        select option { background: var(--bg3); }
        .input-suffix {
          display: flex;
          align-items: center;
          gap: 0;
        }
        .input-suffix input { border-radius: 8px 0 0 8px; flex: 1; min-width: 80px; }
        .input-suffix select {
          flex-shrink: 0;
          width: 70px;
          border-left: none;
          border-radius: 0 8px 8px 0;
          white-space: nowrap;
          font-size: 0.85rem;
          padding: 10px 12px;
          background: var(--bg3);
          border: 1px solid var(--border);
          color: var(--muted);
          font-family: var(--font-mono);
        }
        .input-suffix span {
          flex-shrink: 0;
          border-left: none;
          border-radius: 0 8px 8px 0;
          white-space: nowrap;
          font-size: 0.85rem;
          padding: 10px 12px;
          background: var(--bg3);
          border: 1px solid var(--border);
          color: var(--muted);
          font-family: var(--font-mono);
        }

        /* CARDS CONVERSOR */
        .cards-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
          margin-bottom: 20px;
        }
        @media (max-width: 520px) { .cards-grid { grid-template-columns: 1fr; } }

        .card {
          border-radius: 12px;
          overflow: hidden;
          border: 1px solid var(--border);
        }
        .card-mkt { border-color: rgba(37,99,235,0.4); background: linear-gradient(160deg, rgba(37,99,235,0.1), rgba(37,99,235,0.04)); }
        .card-real { border-color: rgba(124,58,237,0.4); background: linear-gradient(160deg, rgba(124,58,237,0.1), rgba(124,58,237,0.04)); }

        .card-header {
          padding: 14px 16px 10px;
          display: flex;
          align-items: center;
          gap: 10px;
          border-bottom: 1px solid var(--border);
        }
        .badge {
          font-family: var(--font-mono);
          font-size: 0.6rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          padding: 3px 8px;
          border-radius: 4px;
        }
        .badge-mkt { background: rgba(37,99,235,0.3); color: var(--mkt-glow); border: 1px solid rgba(37,99,235,0.5); }
        .badge-real { background: rgba(124,58,237,0.3); color: var(--real-glow); border: 1px solid rgba(124,58,237,0.5); }
        .card-sub { font-size: 0.7rem; color: var(--muted); font-family: var(--font-mono); }

        .card-body { padding: 12px 16px; display: flex; flex-direction: column; gap: 8px; }

        .row { display: flex; justify-content: space-between; align-items: center; }
        .row-label { font-size: 0.75rem; color: var(--muted); }
        .row-val { font-family: var(--font-mono); font-size: 0.85rem; color: var(--text); }
        .row-hl .row-label { color: var(--text); font-weight: 500; }
        .row-hl .row-val {
          font-size: 1.1rem;
          font-weight: 700;
          color: #fff;
        }
        .card-note {
          padding: 8px 16px 14px;
          font-size: 0.67rem;
          color: var(--muted);
          font-style: italic;
          font-family: var(--font-mono);
        }

        /* RESULTADO DOWNLOAD */
        .result-panel {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
          margin-bottom: 20px;
        }
        @media (max-width: 520px) { .result-panel { grid-template-columns: 1fr; } }

        .result-speed, .result-time {
          background: var(--bg2);
          border: 1px solid var(--border);
          border-radius: 12px;
          padding: 20px;
        }
        .result-speed { border-color: rgba(37,99,235,0.4); }
        .result-time { border-color: rgba(124,58,237,0.4); }
        .result-empty { display: flex; align-items: center; justify-content: center; color: var(--muted); font-size: 0.85rem; }
        .result-label { font-family: var(--font-mono); font-size: 0.6rem; letter-spacing: 0.15em; color: var(--muted); margin-bottom: 10px; }
        .result-big { font-family: var(--font-display); font-size: 2.2rem; font-weight: 700; color: #fff; line-height: 1.1; }
        .result-unit { font-size: 1.2rem; color: var(--muted); }
        .result-formula { font-family: var(--font-mono); font-size: 0.7rem; color: var(--muted); margin-top: 8px; }
        .result-analogy { font-size: 0.85rem; color: var(--real-glow); margin-top: 8px; }

        /* EXEMPLOS */
        .exemplos-header {
          margin-bottom: 20px;
          display: flex;
          align-items: flex-end;
          gap: 16px;
        }
        .input-group-inline { flex-direction: row; align-items: flex-end; }
        .exemplos-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
          gap: 12px;
          margin-bottom: 20px;
        }
        .exemplo-card {
          background: var(--bg2);
          border: 1px solid var(--border);
          border-radius: 12px;
          padding: 16px;
          cursor: pointer;
          text-align: left;
          transition: all 0.2s;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .exemplo-card:hover { border-color: var(--accent); background: var(--bg3); transform: translateY(-2px); }
        .exemplo-card.ativo { border-color: var(--real-glow); background: rgba(124,58,237,0.1); }
        .ex-icon { font-size: 1.6rem; margin-bottom: 4px; }
        .ex-nome { font-family: var(--font-display); font-weight: 600; font-size: 1rem; color: var(--text); }
        .ex-desc { font-size: 0.7rem; color: var(--muted); }
        .ex-tempo { font-family: var(--font-mono); font-size: 1.1rem; font-weight: 700; color: var(--accent); margin-top: 8px; }

        /* TIP */
        .tip-box {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          background: rgba(14,165,233,0.06);
          border: 1px solid rgba(14,165,233,0.2);
          border-radius: 10px;
          padding: 12px 16px;
          font-size: 0.82rem;
          color: var(--muted);
          line-height: 1.5;
        }
        .tip-icon { font-size: 1rem; flex-shrink: 0; margin-top: 1px; }
        .tip-box b { color: var(--text); }

        /* FOOTER */
        .footer {
          text-align: center;
          margin-top: 48px;
          font-family: var(--font-mono);
          font-size: 0.65rem;
          color: var(--muted);
          letter-spacing: 0.1em;
        }

        /* ANIMAÇÃO DE ENTRADA */
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .conversor, .download, .exemplos {
          animation: fadeUp 0.35s ease;
        }
      `}</style>

      <div className="app">
        <header className="header">
          <div className="logo">QUANTOMEGA</div>
          <div className="tagline">Entenda de verdade sua internet e armazenamento</div>
          <div className="scan-line" />
        </header>

        <nav className="abas">
          {ABAS.map(a => (
            <button
              key={a.id}
              className={`aba-btn ${aba === a.id ? "ativa" : ""}`}
              onClick={() => setAba(a.id)}
            >
              {a.label}
            </button>
          ))}
        </nav>

        {aba === "conversor" && <Conversor />}
        {aba === "download"  && <Download />}
        {aba === "exemplos"  && <Exemplos />}

        <footer className="footer">
          QUANTOMEGA · 1 byte = 8 bits · Base-10 (marketing) vs Base-2 (Windows)
        </footer>
      </div>
    </>
  );
}
