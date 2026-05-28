import { useState, useEffect } from "react";

const ZODIAC_SIGNS = [
  { name: "Aries", urdu: "حمل", symbol: "♈", dates: "Mar 21 – Apr 19", element: "Fire", color: "#FF4D4D" },
  { name: "Taurus", urdu: "ثور", symbol: "♉", dates: "Apr 20 – May 20", element: "Earth", color: "#7CB87C" },
  { name: "Gemini", urdu: "جوزا", symbol: "♊", dates: "May 21 – Jun 20", element: "Air", color: "#FFD700" },
  { name: "Cancer", urdu: "سرطان", symbol: "♋", dates: "Jun 21 – Jul 22", element: "Water", color: "#87CEEB" },
  { name: "Leo", urdu: "اسد", symbol: "♌", dates: "Jul 23 – Aug 22", element: "Fire", color: "#FFA500" },
  { name: "Virgo", urdu: "سنبلہ", symbol: "♍", dates: "Aug 23 – Sep 22", element: "Earth", color: "#8FBC8F" },
  { name: "Libra", urdu: "میزان", symbol: "♎", dates: "Sep 23 – Oct 22", element: "Air", color: "#DDA0DD" },
  { name: "Scorpio", urdu: "عقرب", symbol: "♏", dates: "Oct 23 – Nov 21", element: "Water", color: "#8B0000" },
  { name: "Sagittarius", urdu: "قوس", symbol: "♐", dates: "Nov 22 – Dec 21", element: "Fire", color: "#9370DB" },
  { name: "Capricorn", urdu: "جدی", symbol: "♑", dates: "Dec 22 – Jan 19", element: "Earth", color: "#696969" },
  { name: "Aquarius", urdu: "دلو", symbol: "♒", dates: "Jan 20 – Feb 18", element: "Air", color: "#00CED1" },
  { name: "Pisces", urdu: "حوت", symbol: "♓", dates: "Feb 19 – Mar 20", element: "Water", color: "#6495ED" },
];

const READING_TYPES = [
  { id: "daily", label: "Aaj Ka Din ☀️", icon: "☀️" },
  { id: "love", label: "Mohabbat 💕", icon: "💕" },
  { id: "career", label: "Career 💼", icon: "💼" },
  { id: "health", label: "Sehat 🌿", icon: "🌿" },
  { id: "lucky", label: "Lucky Numbers 🔢", icon: "🔢" },
];

const StarField = () => {
  const stars = Array.from({ length: 80 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 2.5 + 0.5,
    delay: Math.random() * 4,
    duration: Math.random() * 3 + 2,
  }));
  return (
    <div style={{ position: "fixed", inset: 0, overflow: "hidden", pointerEvents: "none", zIndex: 0 }}>
      {stars.map((s) => (
        <div
          key={s.id}
          style={{
            position: "absolute",
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: s.size,
            height: s.size,
            borderRadius: "50%",
            background: "white",
            opacity: 0,
            animation: `twinkle ${s.duration}s ${s.delay}s infinite ease-in-out`,
          }}
        />
      ))}
      <style>{`
        @keyframes twinkle {
          0%, 100% { opacity: 0; transform: scale(0.8); }
          50% { opacity: 1; transform: scale(1.2); }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes glow {
          0%, 100% { box-shadow: 0 0 12px rgba(200,150,255,0.4); }
          50% { box-shadow: 0 0 28px rgba(200,150,255,0.9); }
        }
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
      `}</style>
    </div>
  );
};

export default function AstrologyApp() {
  const [step, setStep] = useState("home"); // home | sign | reading | result
  const [selectedSign, setSelectedSign] = useState(null);
  const [readingType, setReadingType] = useState(null);
  const [name, setName] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [birthDate, setBirthDate] = useState("");

  const getReading = async () => {
    if (!selectedSign || !readingType) return;
    setLoading(true);
    setError("");
    setResult("");
    setStep("result");

    const prompts = {
      daily: `You are a mystical Urdu/Hindi astrologer. Give a beautiful, detailed daily horoscope reading for ${name || "the user"} who is a ${selectedSign.name} (${selectedSign.urdu}). Write in a mix of Urdu and Hindi (Roman script), make it poetic, mystical, and inspiring. Include specific advice for today. 3-4 paragraphs.`,
      love: `You are a mystical Urdu/Hindi astrologer. Give a romantic love horoscope for ${name || "the user"} who is a ${selectedSign.name} (${selectedSign.urdu}). Write in a mix of Urdu and Hindi (Roman script), make it poetic, emotional, and hopeful. Talk about relationships, heart matters, and what the stars say about their love life. 3-4 paragraphs.`,
      career: `You are a mystical Urdu/Hindi astrologer. Give a career and success horoscope for ${name || "the user"} who is a ${selectedSign.name} (${selectedSign.urdu}). Write in Urdu/Hindi Roman script, talk about professional growth, opportunities, and challenges. Be motivating and specific. 3-4 paragraphs.`,
      health: `You are a mystical Urdu/Hindi astrologer. Give a health and wellness horoscope for ${name || "the user"} who is a ${selectedSign.name} (${selectedSign.urdu}). Write in Urdu/Hindi Roman script, talk about physical and mental well-being, what to be careful about, and how to stay healthy. 3-4 paragraphs.`,
      lucky: `You are a mystical Urdu/Hindi astrologer. For ${name || "the user"} who is a ${selectedSign.name} (${selectedSign.urdu}), provide: Lucky Numbers (3), Lucky Colors (2), Lucky Days (2), Lucky Gemstone (1), and a short lucky message. Write in Urdu/Hindi Roman script. Format nicely.`,
    };

    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: [{ role: "user", content: prompts[readingType] }],
        }),
      });
      const data = await res.json();
      const text = data.content?.map((c) => c.text || "").join("\n") || "";
      setResult(text);
    } catch (e) {
      setError("Kuch masla ho gaya. Dobara try karein.");
    }
    setLoading(false);
  };

  const reset = () => {
    setStep("home");
    setSelectedSign(null);
    setReadingType(null);
    setResult("");
    setName("");
    setBirthDate("");
  };

  const appStyle = {
    minHeight: "100vh",
    background: "radial-gradient(ellipse at top, #0d0221 0%, #0a0118 40%, #060012 100%)",
    fontFamily: "'Georgia', serif",
    color: "#e8d5ff",
    position: "relative",
    overflowX: "hidden",
  };

  const cardStyle = {
    background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(180,120,255,0.25)",
    borderRadius: 20,
    backdropFilter: "blur(16px)",
    padding: "32px 28px",
    maxWidth: 540,
    margin: "0 auto",
    animation: "fadeUp 0.6s ease forwards",
  };

  return (
    <div style={appStyle}>
      <StarField />
      <div style={{ position: "relative", zIndex: 1, padding: "24px 16px 48px" }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 36, animation: "fadeUp 0.5s ease forwards" }}>
          <div style={{ fontSize: 52, marginBottom: 8, animation: "pulse 3s infinite" }}>🔮</div>
          <h1 style={{
            fontSize: "clamp(28px, 6vw, 42px)",
            fontWeight: 700,
            background: "linear-gradient(135deg, #c89fff 0%, #ff9ff3 50%, #ffd700 100%)",
            backgroundSize: "200% auto",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            animation: "shimmer 3s linear infinite",
            margin: 0,
            letterSpacing: 2,
          }}>
            Sitaron Ki Baat
          </h1>
          <p style={{ color: "rgba(200,160,255,0.7)", fontSize: 14, marginTop: 6, letterSpacing: 1 }}>
            ✦ AI Powered Astrology ✦
          </p>
        </div>

        {/* HOME */}
        {step === "home" && (
          <div style={cardStyle}>
            <h2 style={{ textAlign: "center", fontSize: 22, color: "#dbb8ff", marginBottom: 6 }}>
              Apna Naam Likhein ✨
            </h2>
            <p style={{ textAlign: "center", fontSize: 13, color: "rgba(180,140,255,0.6)", marginBottom: 24 }}>
              Aur apni burj (zodiac sign) chunein
            </p>
            <input
              placeholder="Aapka naam..."
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={{
                width: "100%",
                padding: "12px 16px",
                background: "rgba(140,80,255,0.1)",
                border: "1px solid rgba(180,120,255,0.3)",
                borderRadius: 12,
                color: "#e8d5ff",
                fontSize: 16,
                outline: "none",
                boxSizing: "border-box",
                marginBottom: 20,
              }}
            />
            <button
              onClick={() => setStep("sign")}
              style={{
                width: "100%",
                padding: "14px",
                background: "linear-gradient(135deg, #8b3dff, #c44dff)",
                border: "none",
                borderRadius: 14,
                color: "white",
                fontSize: 16,
                fontWeight: 700,
                cursor: "pointer",
                letterSpacing: 1,
                animation: "glow 2s infinite",
              }}
            >
              Aage Chalein →
            </button>
          </div>
        )}

        {/* SIGN SELECTION */}
        {step === "sign" && (
          <div style={{ ...cardStyle, maxWidth: 600 }}>
            <h2 style={{ textAlign: "center", fontSize: 20, color: "#dbb8ff", marginBottom: 4 }}>
              {name ? `${name}, ` : ""}Apni Burj Chunein 🌟
            </h2>
            <p style={{ textAlign: "center", fontSize: 12, color: "rgba(180,140,255,0.5)", marginBottom: 24 }}>
              Select your zodiac sign
            </p>
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(120px, 1fr))",
              gap: 12,
            }}>
              {ZODIAC_SIGNS.map((sign) => (
                <div
                  key={sign.name}
                  onClick={() => { setSelectedSign(sign); setStep("reading"); }}
                  style={{
                    padding: "16px 8px",
                    background: selectedSign?.name === sign.name
                      ? `linear-gradient(135deg, ${sign.color}44, ${sign.color}22)`
                      : "rgba(255,255,255,0.04)",
                    border: `1px solid ${sign.color}55`,
                    borderRadius: 14,
                    textAlign: "center",
                    cursor: "pointer",
                    transition: "all 0.2s",
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = `linear-gradient(135deg, ${sign.color}33, ${sign.color}11)`; e.currentTarget.style.transform = "scale(1.04)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.04)"; e.currentTarget.style.transform = "scale(1)"; }}
                >
                  <div style={{ fontSize: 28, marginBottom: 4 }}>{sign.symbol}</div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: sign.color }}>{sign.name}</div>
                  <div style={{ fontSize: 11, color: "rgba(220,180,255,0.6)", marginTop: 2 }}>{sign.urdu}</div>
                  <div style={{ fontSize: 10, color: "rgba(180,140,255,0.4)", marginTop: 4 }}>{sign.dates}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* READING TYPE */}
        {step === "reading" && selectedSign && (
          <div style={cardStyle}>
            <div style={{ textAlign: "center", marginBottom: 24 }}>
              <div style={{ fontSize: 48, marginBottom: 6 }}>{selectedSign.symbol}</div>
              <h2 style={{ fontSize: 22, color: selectedSign.color, margin: 0 }}>{selectedSign.name}</h2>
              <p style={{ fontSize: 13, color: "rgba(200,160,255,0.6)", marginTop: 4 }}>Kaunsi reading chahiye?</p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {READING_TYPES.map((type) => (
                <div
                  key={type.id}
                  onClick={() => { setReadingType(type.id); getReading(); }}
                  style={{
                    padding: "16px 20px",
                    background: "rgba(140,80,255,0.08)",
                    border: "1px solid rgba(180,120,255,0.2)",
                    borderRadius: 14,
                    cursor: "pointer",
                    fontSize: 16,
                    fontWeight: 600,
                    color: "#dbb8ff",
                    transition: "all 0.2s",
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(140,80,255,0.2)"; e.currentTarget.style.borderColor = "rgba(180,120,255,0.5)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(140,80,255,0.08)"; e.currentTarget.style.borderColor = "rgba(180,120,255,0.2)"; }}
                >
                  <span style={{ fontSize: 22 }}>{type.icon}</span>
                  {type.label}
                </div>
              ))}
            </div>
            <button
              onClick={() => setStep("sign")}
              style={{ marginTop: 16, width: "100%", padding: "10px", background: "transparent", border: "1px solid rgba(180,120,255,0.2)", borderRadius: 12, color: "rgba(200,160,255,0.6)", cursor: "pointer", fontSize: 14 }}
            >
              ← Wapas jao
            </button>
          </div>
        )}

        {/* RESULT */}
        {step === "result" && (
          <div style={cardStyle}>
            {loading && (
              <div style={{ textAlign: "center", padding: "40px 0" }}>
                <div style={{
                  width: 60, height: 60, border: "3px solid rgba(180,120,255,0.2)",
                  borderTopColor: "#c89fff", borderRadius: "50%",
                  margin: "0 auto 20px",
                  animation: "spin 1s linear infinite",
                }} />
                <p style={{ color: "#c89fff", fontSize: 16 }}>Sitare dekh rahe hain... 🔮</p>
                <p style={{ color: "rgba(180,140,255,0.5)", fontSize: 13 }}>Thodi der mein aapki reading tayyar hogi</p>
              </div>
            )}

            {error && (
              <div style={{ textAlign: "center", color: "#ff8080", padding: 20 }}>
                <p>⚠️ {error}</p>
                <button onClick={() => setStep("reading")} style={{ marginTop: 12, padding: "10px 24px", background: "rgba(255,80,80,0.15)", border: "1px solid rgba(255,80,80,0.3)", borderRadius: 10, color: "#ff8080", cursor: "pointer" }}>
                  Dobara Try Karein
                </button>
              </div>
            )}

            {result && !loading && (
              <>
                <div style={{ textAlign: "center", marginBottom: 20 }}>
                  <div style={{ fontSize: 40, marginBottom: 4 }}>{selectedSign?.symbol}</div>
                  <h2 style={{ color: selectedSign?.color, margin: 0, fontSize: 20 }}>
                    {name ? `${name} ka ` : ""}{READING_TYPES.find(r => r.id === readingType)?.label}
                  </h2>
                  <div style={{ width: 60, height: 2, background: `linear-gradient(90deg, transparent, ${selectedSign?.color}, transparent)`, margin: "12px auto" }} />
                </div>
                <div style={{
                  fontSize: 15,
                  lineHeight: 1.9,
                  color: "rgba(228,210,255,0.92)",
                  whiteSpace: "pre-wrap",
                  background: "rgba(100,50,200,0.08)",
                  borderRadius: 14,
                  padding: "20px",
                  border: "1px solid rgba(180,120,255,0.1)",
                }}>
                  {result}
                </div>
                <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
                  <button
                    onClick={() => { setStep("reading"); setResult(""); }}
                    style={{ flex: 1, padding: "12px", background: "rgba(140,80,255,0.15)", border: "1px solid rgba(180,120,255,0.3)", borderRadius: 12, color: "#c89fff", cursor: "pointer", fontSize: 14 }}
                  >
                    🔄 Doosri Reading
                  </button>
                  <button
                    onClick={reset}
                    style={{ flex: 1, padding: "12px", background: "linear-gradient(135deg, #8b3dff, #c44dff)", border: "none", borderRadius: 12, color: "white", cursor: "pointer", fontSize: 14, fontWeight: 700 }}
                  >
                    🏠 Ghar
                  </button>
                </div>
              </>
            )}
          </div>
        )}

        {/* Footer */}
        <p style={{ textAlign: "center", marginTop: 32, fontSize: 12, color: "rgba(180,140,255,0.3)", letterSpacing: 1 }}>
          ✦ Powered by AI ✦ Sirf Manoranjan Ke Liye ✦
        </p>
      </div>
    </div>
  );
}
