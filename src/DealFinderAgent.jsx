import { useState, useRef, useEffect } from "react";

const PLATFORMS = [
  { name: "Amazon", color: "#FF9900", icon: "📦" },
  { name: "Flipkart", color: "#2874F0", icon: "🛒" },
  { name: "Myntra", color: "#FF3F6C", icon: "👗" },
  { name: "Meesho", color: "#9B59B6", icon: "🏷️" },
  { name: "Croma", color: "#6EC72D", icon: "💻" },
  { name: "Snapdeal", color: "#E40046", icon: "⚡" },
];

const SUGGESTIONS = [
  "Find me the best deals on iPhone 15",
  "Compare prices for Sony WH-1000XM5 headphones",
  "Best laptop under ₹50,000",
  "Cheapest Samsung 4K TV right now",
  "Nike running shoes best price",
  "Best deal on OnePlus 12",
];

function PlatformBadge({ name }) {
  const p = PLATFORMS.find(p => p.name.toLowerCase() === name?.toLowerCase()) || { color: "#888", icon: "🛍️" };
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 4,
      background: p.color + "22", border: `1px solid ${p.color}55`,
      borderRadius: 20, padding: "2px 10px", fontSize: 11,
      color: p.color, fontWeight: 700, letterSpacing: 0.5,
      fontFamily: "'DM Mono', monospace"
    }}>
      {p.icon} {name}
    </span>
  );
}

function DealCard({ deal, rank }) {
  const platformStr = deal.platform?.toLowerCase() || "";
  const p = PLATFORMS.find(p => platformStr.includes(p.name.toLowerCase())) || { color: "#f59e0b", icon: "🛍️" };
  const isBest = rank === 0;

  return (
    <div style={{
      background: isBest ? `linear-gradient(135deg, ${p.color}18, ${p.color}08)` : "#1a1a1a",
      border: `1.5px solid ${isBest ? p.color : "#2a2a2a"}`,
      borderRadius: 16, padding: "16px 18px",
      position: "relative", overflow: "hidden",
      transition: "transform 0.2s, box-shadow 0.2s",
      cursor: "default",
      animation: `slideUp 0.4s ${rank * 0.08}s both ease-out`
    }}
      onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = `0 8px 24px ${p.color}33`; }}
      onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; }}
    >
      {isBest && (
        <div style={{
          position: "absolute", top: 0, right: 0,
          background: p.color, color: "#fff",
          fontSize: 10, fontWeight: 800, letterSpacing: 1,
          padding: "4px 12px", borderRadius: "0 16px 0 12px",
          fontFamily: "'DM Mono', monospace"
        }}>BEST DEAL ★</div>
      )}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12 }}>
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
            <span style={{ fontSize: 18 }}>{p.icon}</span>
            <span style={{ color: p.color, fontWeight: 700, fontSize: 13, fontFamily: "'DM Mono', monospace" }}>
              {deal.platform}
            </span>
            {deal.rating && (
              <span style={{ color: "#f1c40f", fontSize: 11 }}>
                {"★".repeat(Math.round(deal.rating))} {deal.rating}
              </span>
            )}
          </div>
          <div style={{ color: "#e0e0e0", fontSize: 14, fontWeight: 500, marginBottom: 4, lineHeight: 1.4 }}>
            {deal.productName}
          </div>
          {deal.highlights && (
            <div style={{ color: "#888", fontSize: 12, lineHeight: 1.5 }}>{deal.highlights}</div>
          )}
          {deal.offer && (
            <div style={{
              marginTop: 8, display: "inline-block",
              background: "#22c55e22", border: "1px solid #22c55e44",
              color: "#22c55e", fontSize: 11, borderRadius: 6,
              padding: "2px 8px", fontFamily: "'DM Mono', monospace"
            }}>🏷️ {deal.offer}</div>
          )}
        </div>
        <div style={{ textAlign: "right", flexShrink: 0 }}>
          <div style={{
            color: isBest ? p.color : "#e0e0e0",
            fontSize: isBest ? 22 : 18,
            fontWeight: 900, fontFamily: "'DM Mono', monospace",
            lineHeight: 1
          }}>{deal.price}</div>
          {deal.originalPrice && (
            <div style={{ color: "#555", fontSize: 12, textDecoration: "line-through", marginTop: 2 }}>
              {deal.originalPrice}
            </div>
          )}
          {deal.discount && (
            <div style={{ color: "#22c55e", fontSize: 12, fontWeight: 700, marginTop: 2 }}>
              {deal.discount} OFF
            </div>
          )}
          {deal.link && (
            <a href={deal.link} target="_blank" rel="noopener noreferrer" style={{
              display: "inline-block", marginTop: 8,
              background: p.color, color: "#fff",
              fontSize: 11, fontWeight: 700, borderRadius: 8,
              padding: "5px 12px", textDecoration: "none",
              fontFamily: "'DM Mono', monospace", letterSpacing: 0.5
            }}>VIEW →</a>
          )}
        </div>
      </div>
    </div>
  );
}

function SavingsSummary({ deals }) {
  if (!deals || deals.length < 2) return null;
  const prices = deals.map(d => {
    const num = parseFloat(d.price?.replace(/[^0-9.]/g, ""));
    return isNaN(num) ? null : num;
  }).filter(Boolean);
  if (prices.length < 2) return null;
  const min = Math.min(...prices);
  const max = Math.max(...prices);
  const savings = max - min;
  if (savings <= 0) return null;
  return (
    <div style={{
      background: "#22c55e15", border: "1px solid #22c55e33",
      borderRadius: 12, padding: "12px 16px", marginBottom: 16,
      display: "flex", alignItems: "center", gap: 12
    }}>
      <span style={{ fontSize: 24 }}>💰</span>
      <div>
        <div style={{ color: "#22c55e", fontWeight: 800, fontSize: 15, fontFamily: "'DM Mono', monospace" }}>
          Save up to ₹{savings.toLocaleString("en-IN")}
        </div>
        <div style={{ color: "#888", fontSize: 12 }}>by choosing the best deal over the most expensive option</div>
      </div>
    </div>
  );
}

function ThinkingState({ stage }) {
  const stages = [
    { label: "Searching platforms…", icon: "🔍" },
    { label: "Comparing prices…", icon: "⚖️" },
    { label: "Finding best deals…", icon: "🎯" },
  ];
  const s = stages[stage % stages.length];
  return (
    <div style={{
      display: "flex", alignItems: "center", gap: 12,
      padding: "14px 18px", background: "#1a1a1a",
      border: "1px solid #2a2a2a", borderRadius: 14
    }}>
      <span style={{ fontSize: 20, animation: "spin 1s linear infinite" }}>{s.icon}</span>
      <div>
        <div style={{ color: "#e0e0e0", fontSize: 13, fontWeight: 600 }}>{s.label}</div>
        <div style={{ display: "flex", gap: 4, marginTop: 6 }}>
          {PLATFORMS.map((p, i) => (
            <div key={p.name} style={{
              height: 3, flex: 1, borderRadius: 2,
              background: p.color,
              animation: `bar 1.5s ${i * 0.15}s ease-in-out infinite alternate`
            }} />
          ))}
        </div>
      </div>
    </div>
  );
}

// Parse Claude's plain-text DEAL blocks into structured objects
function parseDeals(text) {
  const deals = [];
  // Split on DEAL: markers
  const blocks = text.split(/\n(?=DEAL:)/);
  for (const block of blocks) {
    if (!block.trim().startsWith("DEAL:")) continue;
    const get = (key) => {
      const m = block.match(new RegExp(`${key}:\\s*(.+)`));
      return m ? m[1].trim() : "";
    };
    deals.push({
      platform: get("PLATFORM"),
      productName: get("PRODUCT"),
      price: get("PRICE"),
      originalPrice: get("WAS"),
      discount: get("DISCOUNT"),
      offer: get("OFFER"),
      rating: parseFloat(get("RATING")) || null,
      highlights: get("SPECS"),
      link: get("LINK"),
    });
  }
  return deals;
}

function ResultBlock({ content }) {
  // Extract SUMMARY, VERDICT, and DEAL blocks
  const summaryMatch = content.match(/SUMMARY:\s*(.+)/);
  const verdictMatch = content.match(/VERDICT:\s*([\s\S]+?)(?=\nDEAL:|\nSUMMARY:|$)/);
  const summary = summaryMatch ? summaryMatch[1].trim() : "";
  const verdict = verdictMatch ? verdictMatch[1].trim() : "";

  const deals = parseDeals(content);

  if (deals.length > 0) {
    const sorted = [...deals].sort((a, b) => {
      const pa = parseFloat(a.price?.replace(/[^0-9.]/g, "")) || Infinity;
      const pb = parseFloat(b.price?.replace(/[^0-9.]/g, "")) || Infinity;
      return pa - pb;
    });

    return (
      <div>
        {summary && (
          <div style={{ color: "#aaa", fontSize: 13, marginBottom: 16, lineHeight: 1.6 }}>{summary}</div>
        )}
        <SavingsSummary deals={sorted} />
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {sorted.map((deal, i) => <DealCard key={i} deal={deal} rank={i} />)}
        </div>
        {verdict && (
          <div style={{
            marginTop: 16, padding: "12px 16px",
            background: "#f59e0b18", border: "1px solid #f59e0b33",
            borderRadius: 12, color: "#f59e0b", fontSize: 13, lineHeight: 1.6
          }}>
            <strong>🤖 Agent Verdict:</strong> {verdict}
          </div>
        )}
      </div>
    );
  }

  // Fallback: plain readable text
  return (
    <div style={{ color: "#d0d0d0", fontSize: 14, lineHeight: 1.7, whiteSpace: "pre-wrap" }}>
      {content}
    </div>
  );
}

export default function DealFinderAgent() {
  const [query, setQuery] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [thinkStage, setThinkStage] = useState(0);
  const timerRef = useRef(null);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  useEffect(() => {
    if (loading) {
      timerRef.current = setInterval(() => setThinkStage(s => s + 1), 1200);
    } else {
      clearInterval(timerRef.current);
      setThinkStage(0);
    }
    return () => clearInterval(timerRef.current);
  }, [loading]);

  async function search() {
    const q = query.trim();
    if (!q || loading) return;
    setQuery("");
    setMessages(prev => [...prev, { role: "user", content: q }]);
    setLoading(true);

    // Step 1: Fetch real-time search results from SerpApi
    let searchContext = "";
    try {
      const platforms = ["Amazon India", "Flipkart", "Myntra", "Meesho", "Croma", "Snapdeal"];
      const PLATFORM_DOMAINS = {
        "Amazon India": "amazon.in",
        "Flipkart": "flipkart.com",
        "Myntra": "myntra.com",
        "Meesho": "meesho.com",
        "Croma": "croma.com",
        "Snapdeal": "snapdeal.com",
      };
      const searchResults = await Promise.all(
        platforms.map(platform => {
          const domain = PLATFORM_DOMAINS[platform];
          return fetch(`/api/serpapi/search.json?q=${encodeURIComponent(q + " site:" + domain)}&api_key=${import.meta.env.VITE_SERPAPI_KEY}&num=5&gl=in&hl=en`)
            .then(r => r.json())
            .then(data => ({
              platform,
              results: (data.organic_results || [])
                .filter(r => r.link?.includes(domain))
                .slice(0, 2)
                .map(r => ({ title: r.title, snippet: r.snippet, link: r.link }))
            }))
            .catch(() => ({ platform, results: [] }));
        })
      );

      searchContext = searchResults
        .filter(s => s.results.length > 0)
        .map(s => `${s.platform}:\n${s.results.map(r => `- ${r.title}\n  ${r.snippet}\n  URL: ${r.link}`).join("\n")}`)
        .join("\n\n");
    } catch (e) {
      searchContext = "";
    }

    const SYSTEM = `You are a smart e-commerce deal-finding agent for Indian shoppers.
${
  searchContext
    ? `Use ONLY the following REAL live search results to extract current prices. Do not make up prices.\n\nLIVE SEARCH DATA:\n${searchContext}`
    : "Use your knowledge to provide realistic Indian market prices."
}

Respond ONLY using this plain-text format — no JSON, no markdown, no code blocks:

SUMMARY: One or two sentences about what you found overall.

DEAL:
PLATFORM: Amazon
PRODUCT: Full product name with specs/variant
PRICE: ₹XX,XXX
WAS: ₹XX,XXX
DISCOUNT: XX%
OFFER: Any bank or coupon offer
RATING: 4.3
SPECS: Key specs in one line
LINK: https://www.amazon.in/...

DEAL:
PLATFORM: Flipkart
...repeat for each platform...

VERDICT: Your recommendation — which deal to pick and why.

Rules:
- Include 4–6 DEAL blocks across different platforms
- Extract REAL prices from the search data provided above
- Prices in ₹ INR
- Use the actual URLs from the search data for LINK fields
- LINK must only be from these domains: amazon.in, flipkart.com, myntra.com, meesho.com, croma.com, snapdeal.com
- NEVER use links from instagram.com, youtube.com, facebook.com, twitter.com, blogs, or any non-ecommerce site
- If no valid product link is available for a platform, omit the LINK field entirely
- Each field on its own line with the label and a colon
- No JSON, no backticks, no markdown formatting whatsoever`;

    try {
      const history = messages
        .filter(m => m.role === "user" || m.role === "assistant")
        .map(m => ({ role: m.role, content: typeof m.content === "string" ? m.content : "" }))
        .filter(m => m.content);
      const res = await fetch("/api/groq/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${import.meta.env.VITE_GROQ_API_KEY}`,
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          max_tokens: 1500,
          messages: [
            { role: "system", content: SYSTEM },
            ...history,
            { role: "user", content: `Find me the best deals for: ${q}` }
          ]
        })
      });

      const data = await res.json();
      const text = data.choices?.[0]?.message?.content || "";

      setMessages(prev => [...prev, { role: "assistant", content: text || "Sorry, I couldn't find deals right now. Try again!" }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: "assistant", content: `⚠️ Error: ${err.message}` }]);
    }

    setLoading(false);
    setTimeout(() => inputRef.current?.focus(), 100);
  }

  function handleKey(e) {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); search(); }
  }

  const isEmpty = messages.length === 0;

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0a0a0a",
      color: "#e0e0e0",
      fontFamily: "'DM Sans', 'Segoe UI', system-ui, sans-serif",
      display: "flex", flexDirection: "column",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700;900&family=DM+Mono:wght@400;500;700&display=swap');
        @keyframes slideUp { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: none; } }
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes bar { from { opacity: 0.3; } to { opacity: 1; } }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-thumb { background: #2a2a2a; border-radius: 4px; }
        * { box-sizing: border-box; }
        textarea { outline: none; }
        button { cursor: pointer; }
      `}</style>

      {/* Header */}
      <div style={{
        padding: "20px 24px 16px",
        borderBottom: "1px solid #1a1a1a",
        background: "#0a0a0a",
        display: "flex", alignItems: "center", gap: 14,
        position: "sticky", top: 0, zIndex: 10
      }}>
        <div style={{
          width: 44, height: 44, borderRadius: 14,
          background: "linear-gradient(135deg, #f59e0b, #ef4444)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 22, boxShadow: "0 0 24px #f59e0b55", flexShrink: 0
        }}>🛍️</div>
        <div>
          <div style={{ fontWeight: 900, fontSize: 18, letterSpacing: -0.5, color: "#fff" }}>
            Deal<span style={{ color: "#f59e0b" }}>Hunter</span> AI
          </div>
          <div style={{ fontSize: 11, color: "#555", fontFamily: "'DM Mono', monospace", letterSpacing: 1 }}>
            COMPARING {PLATFORMS.length} PLATFORMS · INDIA
          </div>
        </div>
        <div style={{ marginLeft: "auto", display: "flex", gap: 6, flexWrap: "wrap", justifyContent: "flex-end" }}>
          {PLATFORMS.map(p => (
            <span key={p.name} title={p.name} style={{
              fontSize: 16, cursor: "default", opacity: 0.8,
              filter: "grayscale(0.2)"
            }}>{p.icon}</span>
          ))}
        </div>
      </div>

      {/* Messages */}
      <div style={{ flex: 1, overflowY: "auto", padding: "24px 16px", maxWidth: 760, margin: "0 auto", width: "100%" }}>
        {isEmpty ? (
          <div style={{ animation: "fadeIn 0.5s ease", textAlign: "center", paddingTop: 40 }}>
            <div style={{ fontSize: 56, marginBottom: 16 }}>🔍</div>
            <div style={{ fontSize: 22, fontWeight: 900, color: "#fff", marginBottom: 8 }}>
              Find the Best Deals Instantly
            </div>
            <div style={{ color: "#555", fontSize: 14, marginBottom: 40 }}>
              I compare prices across Amazon, Flipkart, Myntra & more — saving you time & money.
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, maxWidth: 560, margin: "0 auto" }}>
              {SUGGESTIONS.map((s, i) => (
                <button key={i} onClick={() => { setQuery(s); setTimeout(() => inputRef.current?.focus(), 50); }}
                  style={{
                    background: "#141414", border: "1px solid #222",
                    borderRadius: 12, padding: "12px 14px",
                    color: "#bbb", fontSize: 13, textAlign: "left",
                    transition: "all 0.2s", lineHeight: 1.4,
                    animation: `slideUp 0.4s ${i * 0.06}s both ease-out`
                  }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = "#f59e0b"; e.currentTarget.style.color = "#fff"; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = "#222"; e.currentTarget.style.color = "#bbb"; }}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            {messages.map((msg, i) => (
              <div key={i} style={{ animation: "slideUp 0.3s ease" }}>
                {msg.role === "user" ? (
                  <div style={{ display: "flex", justifyContent: "flex-end" }}>
                    <div style={{
                      background: "linear-gradient(135deg, #f59e0b, #ef4444)",
                      color: "#000", fontWeight: 700, fontSize: 14,
                      borderRadius: "18px 18px 4px 18px",
                      padding: "12px 18px", maxWidth: "70%",
                      boxShadow: "0 4px 20px #f59e0b44"
                    }}>{msg.content}</div>
                  </div>
                ) : (
                  <div style={{
                    background: "#111", border: "1px solid #1e1e1e",
                    borderRadius: 18, padding: "18px 20px"
                  }}>
                    <div style={{
                      display: "flex", alignItems: "center", gap: 8, marginBottom: 14,
                      paddingBottom: 10, borderBottom: "1px solid #1e1e1e"
                    }}>
                      <span style={{ fontSize: 16 }}>🤖</span>
                      <span style={{ color: "#f59e0b", fontSize: 12, fontWeight: 700, fontFamily: "'DM Mono', monospace", letterSpacing: 1 }}>
                        DEALHUNTER AGENT
                      </span>
                    </div>
                    <ResultBlock content={msg.content} />
                  </div>
                )}
              </div>
            ))}
            {loading && (
              <div style={{ animation: "slideUp 0.3s ease" }}>
                <div style={{ background: "#111", border: "1px solid #1e1e1e", borderRadius: 18, padding: "18px 20px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14, paddingBottom: 10, borderBottom: "1px solid #1e1e1e" }}>
                    <span style={{ fontSize: 16 }}>🤖</span>
                    <span style={{ color: "#f59e0b", fontSize: 12, fontWeight: 700, fontFamily: "'DM Mono', monospace", letterSpacing: 1 }}>
                      DEALHUNTER AGENT
                    </span>
                  </div>
                  <ThinkingState stage={thinkStage} />
                </div>
              </div>
            )}
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div style={{
        padding: "16px", borderTop: "1px solid #1a1a1a",
        background: "#0a0a0a", position: "sticky", bottom: 0
      }}>
        <div style={{
          maxWidth: 760, margin: "0 auto",
          display: "flex", gap: 10, alignItems: "flex-end"
        }}>
          <div style={{ flex: 1, position: "relative" }}>
            <textarea
              ref={inputRef}
              value={query}
              onChange={e => setQuery(e.target.value)}
              onKeyDown={handleKey}
              placeholder="Search for any product… e.g. 'best deal on AirPods Pro'"
              disabled={loading}
              rows={1}
              style={{
                width: "100%", background: "#141414",
                border: "1.5px solid #2a2a2a", borderRadius: 14,
                padding: "13px 16px", paddingRight: 48,
                color: "#e0e0e0", fontSize: 14,
                fontFamily: "'DM Sans', system-ui, sans-serif",
                resize: "none", lineHeight: 1.5,
                transition: "border-color 0.2s",
                minHeight: 48, maxHeight: 120,
                opacity: loading ? 0.6 : 1
              }}
              onFocus={e => e.target.style.borderColor = "#f59e0b"}
              onBlur={e => e.target.style.borderColor = "#2a2a2a"}
            />
          </div>
          <button onClick={search} disabled={loading || !query.trim()}
            style={{
              width: 48, height: 48, borderRadius: 14, border: "none",
              background: loading || !query.trim()
                ? "#1a1a1a"
                : "linear-gradient(135deg, #f59e0b, #ef4444)",
              color: loading || !query.trim() ? "#444" : "#000",
              fontSize: 20, fontWeight: 900,
              display: "flex", alignItems: "center", justifyContent: "center",
              transition: "all 0.2s", flexShrink: 0,
              boxShadow: !loading && query.trim() ? "0 4px 16px #f59e0b55" : "none"
            }}>
            {loading ? "⏳" : "→"}
          </button>
        </div>
        <div style={{ textAlign: "center", color: "#2a2a2a", fontSize: 11, marginTop: 8, fontFamily: "'DM Mono', monospace" }}>
          POWERED BY CLAUDE AI · NO API KEY REQUIRED
        </div>
      </div>
    </div>
  );
}
