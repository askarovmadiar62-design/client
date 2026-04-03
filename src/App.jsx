import React, { useState } from "react";
import { apiAssistantShops } from "./api.js";

export default function App() {
  const [query, setQuery] = useState("iPhone 13 128GB");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [messages, setMessages] = useState([]);
  const [compare, setCompare] = useState(null);

  function renderTextWithLinks(text) {
    const s = String(text ?? "");
    const urlRe = /(https?:\/\/[^\s]+)/g;
    const parts = s.split(urlRe);
    return parts.map((p, idx) => {
      if (idx % 2 === 1) {
        const href = p;
        return (
          <a key={idx} href={href} target="_blank" rel="noreferrer" style={{ color: "#93c5fd" }}>
            {href}
          </a>
        );
      }
      return <React.Fragment key={idx}>{p}</React.Fragment>;
    });
  }

  const ui = {
    page: {
      minHeight: "100vh",
      background: "linear-gradient(180deg, #0b1220 0%, #0b1220 35%, #070b14 100%)",
      color: "#e5e7eb",
      fontFamily: "ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial",
    },
    shell: {
      maxWidth: 900,
      margin: "0 auto",
      padding: 16,
    },
    header: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 12,
      padding: "12px 14px",
      borderRadius: 14,
      border: "1px solid rgba(255,255,255,0.10)",
      background: "rgba(255,255,255,0.06)",
      backdropFilter: "blur(10px)",
    },
    brand: { display: "flex", flexDirection: "column" },
    title: { fontSize: 16, fontWeight: 800, letterSpacing: 0.2 },
    subtitle: { fontSize: 12, color: "rgba(229,231,235,0.75)", marginTop: 2 },
    ownerBadge: {
      fontSize: 12,
      padding: "6px 10px",
      borderRadius: 999,
      background: "rgba(34,197,94,0.12)",
      border: "1px solid rgba(34,197,94,0.25)",
      color: "#86efac",
      whiteSpace: "nowrap",
    },
    grid: { marginTop: 14 },
    card: {
      borderRadius: 14,
      border: "1px solid rgba(255,255,255,0.10)",
      background: "rgba(255,255,255,0.06)",
      overflow: "hidden",
    },
    cardHeader: {
      padding: "12px 14px",
      borderBottom: "1px solid rgba(255,255,255,0.10)",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 10,
    },
    cardTitle: { fontSize: 13, fontWeight: 800, color: "rgba(229,231,235,0.9)" },
    cardBody: { padding: 14 },
    split: {
      display: "flex",
      flexDirection: "column",
      minHeight: 640,
      height: "calc(100vh - 140px)",
    },
    chatScroll: {
      flex: 1,
      overflow: "auto",
      padding: 14,
      display: "flex",
      flexDirection: "column",
      gap: 10,
    },
    emptyState: {
      color: "rgba(229,231,235,0.70)",
      fontSize: 13,
      lineHeight: 1.4,
    },
    bubbleRow: { display: "flex" },
    bubbleUser: {
      marginLeft: "auto",
      maxWidth: "78%",
      background: "linear-gradient(180deg, rgba(59,130,246,0.35) 0%, rgba(59,130,246,0.18) 100%)",
      border: "1px solid rgba(59,130,246,0.35)",
      borderRadius: 14,
      padding: "10px 12px",
      color: "#e5e7eb",
      whiteSpace: "pre-wrap",
    },
    bubbleAssistant: {
      marginRight: "auto",
      maxWidth: "78%",
      background: "rgba(255,255,255,0.06)",
      border: "1px solid rgba(255,255,255,0.10)",
      borderRadius: 14,
      padding: "10px 12px",
      color: "#e5e7eb",
      whiteSpace: "pre-wrap",
    },
    bubbleMeta: { fontSize: 11, color: "rgba(229,231,235,0.65)", marginTop: 6 },
    composer: {
      padding: 12,
      borderTop: "1px solid rgba(255,255,255,0.10)",
      background: "rgba(10,14,26,0.70)",
    },
    composerRow: { display: "flex", gap: 10 },
    input: {
      flex: 1,
      padding: "10px 12px",
      borderRadius: 12,
      border: "1px solid rgba(255,255,255,0.10)",
      background: "rgba(255,255,255,0.06)",
      color: "#e5e7eb",
      outline: "none",
      fontSize: 14,
    },
    send: {
      padding: "10px 14px",
      borderRadius: 12,
      border: "1px solid rgba(255,255,255,0.10)",
      background: "rgba(255,255,255,0.10)",
      color: "#e5e7eb",
      cursor: "pointer",
      fontWeight: 800,
    },
    error: {
      marginTop: 12,
      padding: 12,
      background: "rgba(239,68,68,0.12)",
      border: "1px solid rgba(239,68,68,0.22)",
      color: "#fecaca",
      borderRadius: 12,
      fontSize: 13,
      whiteSpace: "pre-wrap",
    },
    productTitle: { fontWeight: 900, fontSize: 14, lineHeight: 1.25 },
    productRow: { marginTop: 8, color: "rgba(229,231,235,0.85)", fontSize: 13 },
    link: { color: "#93c5fd" },
    altItem: {
      marginTop: 10,
      paddingTop: 10,
      borderTop: "1px solid rgba(255,255,255,0.08)",
    },
  };

  async function onCompare(e) {
    e.preventDefault();
    const msg = query.trim();
    if (!msg) return;

    setError("");
    setLoading(true);
    setCompare(null);
    setMessages((m) => [...m, { role: "user", text: msg }]);

    try {
      const data = await apiAssistantShops(msg);
      setCompare(data);
      setMessages((m) => [...m, { role: "assistant", text: data.text || "" }]);
    } catch (err) {
      setError(String(err?.message ?? err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={ui.page} className="app-page">
      <div style={ui.shell} className="app-shell">
        <div style={ui.header} className="app-header">
          <div style={ui.brand}>
            <div style={ui.title}>AI Shopping Assistant (KZ)</div>
            <div style={ui.subtitle}>Попроси найти конкретный товар, и я дам ссылку на карточку</div>
          </div>
          <div style={ui.ownerBadge}>Жаксылык</div>
        </div>

        <div style={ui.grid} className="app-grid">
          <div style={{ ...ui.card, ...ui.split }} className="app-chat-card">
            <div style={ui.cardHeader} className="app-card-header">
              <div style={ui.cardTitle}>Чат</div>
              <div style={{ fontSize: 12, color: "rgba(229,231,235,0.70)" }}>
                {loading ? "Ищу…" : "Готов"}
              </div>
            </div>

            <div style={ui.chatScroll} className="app-chat-scroll">
              {messages.length === 0 ? (
                <div style={ui.emptyState}>
                  Напиши, что хочешь купить.
                  <br />
                  Пример: <b>Samsung S24 8/256 черный</b>
                </div>
              ) : null}

              {messages.map((m, idx) => (
                <div key={idx} style={ui.bubbleRow}>
                  <div
                    style={m.role === "user" ? ui.bubbleUser : ui.bubbleAssistant}
                    className={m.role === "user" ? "app-bubble app-bubble-user" : "app-bubble app-bubble-assistant"}
                  >
                    {renderTextWithLinks(m.text)}
                    <div style={ui.bubbleMeta}>{m.role === "user" ? "Жаксылык" : "Ассистент"}</div>
                  </div>
                </div>
              ))}
            </div>

            <div style={ui.composer} className="app-composer">
              <form onSubmit={onCompare} style={ui.composerRow} className="app-composer-row">
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Например: Samsung S24 8/256 черный"
                  style={ui.input}
                />
                <button type="submit" disabled={loading} style={{ ...ui.send, opacity: loading ? 0.7 : 1 }}>
                  {loading ? "…" : "Отправить"}
                </button>
              </form>
              {error ? <div style={ui.error}>{error}</div> : null}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
