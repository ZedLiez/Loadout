import { useState } from "react";

const AFFILIATE_TAGS = { amazon: "yourtag-20", homedepot: "your-hd-tag", lowes: "your-lowes-tag", walmart: "your-walmart-tag" };

const ALL_RETAILERS = [
  { id: "amazon",       label: "Amazon",        icon: "📦", searchUrl: (q,t) => `https://www.amazon.com/s?k=${q}&tag=${t}` },
  { id: "homedepot",    label: "Home Depot",    icon: "🟠", searchUrl: (q,t) => `https://www.homedepot.com/s/${q}?ref=${t}` },
  { id: "lowes",        label: "Lowe's",        icon: "🔵", searchUrl: (q,t) => `https://www.lowes.com/search?searchTerm=${q}&ref=${t}` },
  { id: "grainger",     label: "Grainger",      icon: "⚙️", searchUrl: (q)   => `https://www.grainger.com/search?searchQuery=${q}` },
  { id: "northerntool", label: "Northern Tool", icon: "🔨", searchUrl: (q)   => `https://www.northerntool.com/shop/tools/search?query=${q}` },
  { id: "walmart",      label: "Walmart",       icon: "🛒", searchUrl: (q,t) => `https://www.walmart.com/search?q=${q}&affp=${t}` },
  { id: "target",       label: "Target",        icon: "🎯", searchUrl: (q)   => `https://www.target.com/s?searchTerm=${q}` },
  { id: "fastenal",     label: "Fastenal",      icon: "🔩", searchUrl: (q)   => `https://www.fastenal.com/products?term=${q}` },
];

const RETAILER_COLORS = { amazon:"#f5a623", homedepot:"#f96302", lowes:"#4a90d9", grainger:"#cc2222", northerntool:"#e8372b", walmart:"#0071ce", target:"#cc0000", fastenal:"#005eb8" };

function getShopUrl(id, name) {
  const r = ALL_RETAILERS.find(r => r.id === id); if (!r) return "#";
  return r.searchUrl(encodeURIComponent(name), AFFILIATE_TAGS[id] || "");
}

const TRADES = [
  { id:"electrician", label:"Electrician",  icon:"⚡" }, { id:"plumber",    label:"Plumber",    icon:"🔧" },
  { id:"welder",      label:"Welder",       icon:"🔥" }, { id:"roofer",     label:"Roofer",     icon:"🏗️" },
  { id:"carpenter",   label:"Carpenter",    icon:"🪚" }, { id:"hvac",       label:"HVAC Tech",  icon:"❄️" },
  { id:"oilgas",      label:"Oil & Gas",    icon:"⛽" }, { id:"ironworker", label:"Ironworker", icon:"🔩" },
];
const LEVELS = ["Apprentice", "Journeyman", "Master"];
const JOB_TYPES = {
  electrician:  ["Residential rough-in","Commercial panel work","Low voltage / data","Industrial maintenance"],
  plumber:      ["New construction","Service & repair","Commercial fit-out","Underground / drainage"],
  welder:       ["Structural steel","Pipe welding","Sheet metal / fab","Maintenance & repair"],
  roofer:       ["Shingle install","Flat / TPO / EPDM","Metal roofing","Repair & inspection"],
  carpenter:    ["Framing","Finish & trim","Formwork","Cabinet & millwork"],
  hvac:         ["Residential install","Commercial RTU","Refrigeration","Controls & BAS"],
  oilgas:       ["Drilling operations","Pipeline","Refinery maintenance","Instrumentation"],
  ironworker:   ["Structural steel erection","Reinforcing (rebar)","Ornamental","Rigging & signaling"],
};
const USA_BRANDS = ["Klein Tools","Milwaukee Tool","Channellock","Estwing","Leatherman","Greenlee","Ideal Industries","Southwire","Hubbell","Proto","L.S. Starrett","Snap-on","Crescent","Irwin","Lenox","Stiletto","Crain","Knipex"];
const TIER_STYLES = {
  Starter:    { color:"#7ecfff", bg:"#7ecfff14", border:"#7ecfff33" },
  Journeyman: { color:"#f5a623", bg:"#f5a62314", border:"#f5a62333" },
  Pro:        { color:"#ff6b35", bg:"#ff6b3514", border:"#ff6b3533" },
};

function TierBadge({ tier }) {
  const s = TIER_STYLES[tier];
  return <span style={{ fontFamily:"'Barlow Condensed',sans-serif", fontWeight:700, fontSize:10, letterSpacing:2, color:s.color, background:s.bg, border:`1px solid ${s.border}`, padding:"2px 8px", borderRadius:2, textTransform:"uppercase" }}>{tier}</span>;
}

function GearItem({ item, index, enabledRetailers }) {
  const retailers = ALL_RETAILERS.filter(r => enabledRetailers.includes(r.id));
  const tierColor = TIER_STYLES[item.tier]?.color || "#444";
  return (
    <div style={{ background:"#0d0d0d", border:"1px solid #1c1c1c", borderLeft:`3px solid ${tierColor}`, padding:"16px 20px", marginBottom:8, animation:`fadeIn 0.3s ease ${index*0.05}s both` }}>
      <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:6, flexWrap:"wrap" }}>
        <TierBadge tier={item.tier} />
        {item.safety && <span style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:10, letterSpacing:2, color:"#ff3b3b", background:"#ff3b3b14", border:"1px solid #ff3b3b33", padding:"2px 8px", borderRadius:2 }}>⚠ SAFETY</span>}
        {item.madeInUSA && <span style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:10, letterSpacing:2, color:"#3d9e6b", background:"#3d9e6b14", border:"1px solid #3d9e6b44", padding:"2px 8px", borderRadius:2 }}>🇺🇸 MADE IN USA</span>}
      </div>
      <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontWeight:700, fontSize:17, color:"#e8e8e8", letterSpacing:0.5, marginBottom:4 }}>{item.name}</div>
      <div style={{ fontSize:12, color:"#555", lineHeight:1.5, fontFamily:"'IBM Plex Mono',monospace", marginBottom: retailers.length ? 12 : 0 }}>{item.reason}</div>
      {retailers.length > 0 && (
        <div style={{ display:"flex", flexWrap:"wrap", gap:6 }}>
          {retailers.map(r => (
            <a key={r.id} href={getShopUrl(r.id, item.name)} target="_blank" rel="noopener noreferrer"
              style={{ display:"inline-flex", alignItems:"center", gap:5, textDecoration:"none", background:"#111", border:"1px solid #222", color:"#555", padding:"5px 12px", fontFamily:"'Barlow Condensed',sans-serif", fontWeight:700, fontSize:11, letterSpacing:1.5, textTransform:"uppercase", transition:"all 0.15s", borderRadius:2 }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = RETAILER_COLORS[r.id]||"#555"; e.currentTarget.style.color = RETAILER_COLORS[r.id]||"#ccc"; e.currentTarget.style.background="#161616"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor="#222"; e.currentTarget.style.color="#555"; e.currentTarget.style.background="#111"; }}
            ><span>{r.icon}</span>{r.label} →</a>
          ))}
        </div>
      )}
    </div>
  );
}

function RetailerToggle({ retailer, enabled, onToggle }) {
  const color = RETAILER_COLORS[retailer.id] || "#666";
  return (
    <button onClick={() => onToggle(retailer.id)} style={{ background: enabled ? "#111" : "transparent", border:`1px solid ${enabled ? color+"55" : "#1a1a1a"}`, color: enabled ? color : "#2e2e2e", padding:"8px 14px", cursor:"pointer", fontFamily:"'Barlow Condensed',sans-serif", fontWeight:700, fontSize:12, letterSpacing:1.5, textTransform:"uppercase", transition:"all 0.15s", borderRadius:2, display:"flex", alignItems:"center", gap:6, whiteSpace:"nowrap" }}>
      <span style={{ fontSize:14 }}>{retailer.icon}</span>{retailer.label}{enabled && <span style={{ opacity:0.5, fontSize:10 }}>✓</span>}
    </button>
  );
}

async function fetchLoadout(trade, level, jobType, madeInUSA) {
  const usaClause = madeInUSA
    ? `IMPORTANT: Strongly prefer American-made brands. Prioritize: ${USA_BRANDS.join(", ")}. Set "madeInUSA": true for items from these brands.`
    : `Set "madeInUSA": false for all items.`;
  const prompt = `You are an expert tradesperson advisor. A ${level} ${trade} needs a gear loadout for: ${jobType}.
Return ONLY valid JSON, no markdown:
{"intro":"<one sentence>","items":[{"name":"<brand + model>","tier":"<Starter|Journeyman|Pro>","reason":"<one sentence>","safety":<true|false>,"madeInUSA":<true|false>}]}
Rules: 10-14 items, mix Starter(3-4)/Journeyman(4-5)/Pro(3-4), real brands+models, tailor to ${jobType}. ${usaClause}`;
  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method:"POST", headers:{"Content-Type":"application/json"},
    body: JSON.stringify({ model:"claude-sonnet-4-20250514", max_tokens:1000, messages:[{role:"user",content:prompt}] }),
  });
  const data = await response.json();
  const raw = data.content.map(b=>b.text||"").join("").trim();
  return JSON.parse(raw.replace(/```json|```/g,"").trim());
}

function Section({ label, children, delay="0s" }) {
  return (
    <div style={{ marginBottom:28, animation:`fadeIn 0.4s ease ${delay} both` }}>
      <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontWeight:700, fontSize:11, letterSpacing:3, color:"#333", marginBottom:12, textTransform:"uppercase" }}>{label}</div>
      {children}
    </div>
  );
}

export default function App() {
  const [trade, setTrade]         = useState(null);
  const [level, setLevel]         = useState(null);
  const [jobType, setJobType]     = useState(null);
  const [enabledRetailers, setEnabledRetailers] = useState(ALL_RETAILERS.map(r=>r.id));
  const [madeInUSA, setMadeInUSA] = useState(false);
  const [result, setResult]       = useState(null);
  const [loading, setLoading]     = useState(false);
  const [error, setError]         = useState(null);

  const canRun = trade && level && jobType && enabledRetailers.length > 0;

  const toggleRetailer = (id) => setEnabledRetailers(p => p.includes(id) ? p.filter(r=>r!==id) : [...p,id]);

  const handleRun = async () => {
    if (!canRun) return;
    setLoading(true); setError(null); setResult(null);
    try { setResult(await fetchLoadout(trade, level, jobType, madeInUSA)); }
    catch { setError("Failed to build loadout. Try again."); }
    finally { setLoading(false); }
  };

  const handleReset = () => { setTrade(null); setLevel(null); setJobType(null); setResult(null); setError(null); };

  const tierGroups = result
    ? ["Starter","Journeyman","Pro"].map(tier=>({ tier, items:result.items.filter(i=>i.tier===tier) })).filter(g=>g.items.length>0)
    : [];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@400;600;700;800;900&family=IBM+Plex+Mono:wght@400;500&display=swap');
        *{box-sizing:border-box;} body{margin:0;background:#080808;}
        @keyframes fadeIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
        @keyframes pulse{0%,100%{opacity:1}50%{opacity:0.3}}
        .trade-btn:hover{background:#161616!important;border-color:#333!important}
        .trade-btn.active{background:#161616!important;border-color:#f5a623!important}
        .level-btn:hover{border-color:#f5a623!important;color:#f5a623!important}
        .level-btn.active{border-color:#f5a623!important;color:#f5a623!important;background:#f5a62310!important}
        .job-btn:hover{border-color:#444!important;background:#111!important}
        .job-btn.active{border-color:#f5a623!important;background:#f5a62310!important;color:#f5a623!important}
        ::-webkit-scrollbar{width:4px} ::-webkit-scrollbar-track{background:#0d0d0d} ::-webkit-scrollbar-thumb{background:#222}
      `}</style>

      <div style={{ minHeight:"100vh", background:"#080808", fontFamily:"'IBM Plex Mono',monospace", maxWidth:700, margin:"0 auto", padding:"48px 20px 80px" }}>

        <div style={{ marginBottom:40, animation:"fadeIn 0.4s ease both" }}>
          <div style={{ display:"flex", alignItems:"center", gap:14, marginBottom:6 }}>
            <h1 style={{ fontFamily:"'Barlow Condensed',sans-serif", fontWeight:900, fontSize:58, letterSpacing:4, color:"#f0f0f0", margin:0, lineHeight:1, textTransform:"uppercase" }}>LOADOUT</h1>
            <div style={{ width:10, height:10, background:"#f5a623", borderRadius:"50%", boxShadow:"0 0 16px #f5a62388", marginBottom:6 }} />
          </div>
          <p style={{ color:"#3a3a3a", fontSize:11, letterSpacing:2, margin:0, textTransform:"uppercase" }}>AI Gear Recommender for Trades Professionals</p>
        </div>

        <Section label="01 — YOUR TRADE">
          <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:8 }}>
            {TRADES.map(t => (
              <button key={t.id} className={`trade-btn${trade===t.id?" active":""}`}
                onClick={() => { setTrade(t.id); setJobType(null); setResult(null); }}
                style={{ background:trade===t.id?"#161616":"#0d0d0d", border:`1px solid ${trade===t.id?"#f5a623":"#1c1c1c"}`, color:trade===t.id?"#f5a623":"#777", padding:"12px 8px", cursor:"pointer", textAlign:"center", transition:"all 0.15s", display:"flex", flexDirection:"column", alignItems:"center", gap:6 }}>
                <span style={{ fontSize:20 }}>{t.icon}</span>
                <span style={{ fontFamily:"'Barlow Condensed',sans-serif", fontWeight:700, fontSize:12, letterSpacing:1, textTransform:"uppercase" }}>{t.label}</span>
              </button>
            ))}
          </div>
        </Section>

        {trade && (
          <Section label="02 — EXPERIENCE LEVEL" delay="0.05s">
            <div style={{ display:"flex", gap:10 }}>
              {LEVELS.map(l => (
                <button key={l} className={`level-btn${level===l?" active":""}`}
                  onClick={() => { setLevel(l); setResult(null); }}
                  style={{ flex:1, background:"transparent", border:`1px solid ${level===l?"#f5a623":"#222"}`, color:level===l?"#f5a623":"#555", padding:"14px", cursor:"pointer", fontFamily:"'Barlow Condensed',sans-serif", fontWeight:700, fontSize:14, letterSpacing:2, textTransform:"uppercase", transition:"all 0.15s" }}>
                  {l}
                </button>
              ))}
            </div>
          </Section>
        )}

        {trade && level && (
          <Section label="03 — JOB TYPE" delay="0.1s">
            <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
              {(JOB_TYPES[trade]||[]).map(j => (
                <button key={j} className={`job-btn${jobType===j?" active":""}`}
                  onClick={() => { setJobType(j); setResult(null); }}
                  style={{ background:jobType===j?"#f5a62310":"transparent", border:`1px solid ${jobType===j?"#f5a623":"#1c1c1c"}`, color:jobType===j?"#f5a623":"#555", padding:"13px 18px", cursor:"pointer", textAlign:"left", fontFamily:"'Barlow Condensed',sans-serif", fontWeight:600, fontSize:15, letterSpacing:1, transition:"all 0.15s" }}>
                  {j}
                </button>
              ))}
            </div>
          </Section>
        )}

        {trade && level && jobType && (
          <Section label="04 — PREFERENCES" delay="0.15s">
            <button onClick={() => setMadeInUSA(p=>!p)} style={{ display:"flex", alignItems:"center", gap:10, background:madeInUSA?"#3d9e6b18":"transparent", border:`1px solid ${madeInUSA?"#3d9e6b66":"#1e1e1e"}`, color:madeInUSA?"#3d9e6b":"#3a3a3a", padding:"12px 18px", cursor:"pointer", width:"100%", fontFamily:"'Barlow Condensed',sans-serif", fontWeight:700, fontSize:14, letterSpacing:2, textTransform:"uppercase", transition:"all 0.15s", textAlign:"left", marginBottom:16 }}>
              <span style={{ fontSize:18 }}>🇺🇸</span>
              <span>Prefer Made in USA gear</span>
              <span style={{ marginLeft:"auto", fontSize:11, color:madeInUSA?"#3d9e6b":"#2a2a2a" }}>{madeInUSA?"ON ✓":"OFF"}</span>
            </button>
            <div style={{ fontSize:10, color:"#2a2a2a", letterSpacing:2, fontFamily:"'Barlow Condensed',sans-serif", textTransform:"uppercase", marginBottom:10 }}>SHOP AT — click to exclude</div>
            <div style={{ display:"flex", flexWrap:"wrap", gap:8 }}>
              {ALL_RETAILERS.map(r => <RetailerToggle key={r.id} retailer={r} enabled={enabledRetailers.includes(r.id)} onToggle={toggleRetailer} />)}
            </div>
            {enabledRetailers.length === 0 && (
              <div style={{ color:"#ff3b3b", fontSize:11, marginTop:10, letterSpacing:1 }}>⚠ Enable at least one retailer</div>
            )}
          </Section>
        )}

        {canRun && !result && !loading && (
          <div style={{ marginTop:8, animation:"fadeIn 0.3s ease both" }}>
            <button onClick={handleRun} style={{ width:"100%", background:"#f5a623", color:"#000", border:"none", padding:"18px", fontFamily:"'Barlow Condensed',sans-serif", fontWeight:900, fontSize:18, letterSpacing:4, textTransform:"uppercase", cursor:"pointer" }}>
              BUILD MY LOADOUT →
            </button>
          </div>
        )}

        {loading && <div style={{ textAlign:"center", padding:"48px 0", color:"#333", fontFamily:"'Barlow Condensed',sans-serif", fontSize:14, letterSpacing:4, animation:"pulse 1.5s ease infinite" }}>BUILDING YOUR LOADOUT...</div>}
        {error && <div style={{ marginTop:20, padding:"16px 20px", background:"#ff3b3b0d", border:"1px solid #ff3b3b33", color:"#ff3b3b", fontSize:12, letterSpacing:1 }}>⚠ {error}</div>}

        {result && (
          <div style={{ marginTop:32 }}>
            <div style={{ marginBottom:24, padding:"16px 20px", background:"#0d0d0d", borderLeft:"3px solid #f5a623", animation:"fadeIn 0.4s ease both" }}>
              <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontWeight:700, fontSize:13, letterSpacing:2, color:"#f5a623", marginBottom:4, textTransform:"uppercase" }}>
                {level} {trade} — {jobType}
                {madeInUSA && <span style={{ color:"#3d9e6b", marginLeft:12 }}>🇺🇸 USA PREFERRED</span>}
              </div>
              <div style={{ color:"#888", fontSize:13, lineHeight:1.5 }}>{result.intro}</div>
            </div>

            <div style={{ display:"flex", flexWrap:"wrap", gap:6, marginBottom:20 }}>
              {ALL_RETAILERS.filter(r=>enabledRetailers.includes(r.id)).map(r => (
                <span key={r.id} style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:10, letterSpacing:1.5, color:RETAILER_COLORS[r.id]||"#666", background:(RETAILER_COLORS[r.id]||"#666")+"14", border:`1px solid ${(RETAILER_COLORS[r.id]||"#666")}33`, padding:"2px 8px", borderRadius:2 }}>
                  {r.icon} {r.label}
                </span>
              ))}
            </div>

            {tierGroups.map(({ tier, items }) => (
              <div key={tier} style={{ marginBottom:28 }}>
                <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontWeight:800, fontSize:11, letterSpacing:3, color:TIER_STYLES[tier].color, borderBottom:`1px solid ${TIER_STYLES[tier].border}`, paddingBottom:8, marginBottom:12, textTransform:"uppercase" }}>— {tier} Tier</div>
                {items.map((item,i) => <GearItem key={i} item={item} index={i} enabledRetailers={enabledRetailers} />)}
              </div>
            ))}

            <div style={{ marginTop:32, display:"flex", gap:10 }}>
              <button onClick={handleReset} style={{ flex:1, background:"transparent", border:"1px solid #222", color:"#555", padding:"14px", fontFamily:"'Barlow Condensed',sans-serif", fontWeight:700, fontSize:14, letterSpacing:3, cursor:"pointer", textTransform:"uppercase" }}>← NEW LOADOUT</button>
              <button onClick={handleRun} style={{ flex:1, background:"#1a1a1a", border:"1px solid #2a2a2a", color:"#888", padding:"14px", fontFamily:"'Barlow Condensed',sans-serif", fontWeight:700, fontSize:14, letterSpacing:3, cursor:"pointer", textTransform:"uppercase" }}>↺ REGENERATE</button>
            </div>
          </div>
        )}

        <div style={{ marginTop:60, paddingTop:24, borderTop:"1px solid #111", display:"flex", justifyContent:"space-between", color:"#1e1e1e", fontSize:10, letterSpacing:2, fontFamily:"'Barlow Condensed',sans-serif", textTransform:"uppercase" }}>
          <span>Loadout © 2026</span>
          <span>Links earn affiliate commission</span>
        </div>
      </div>
    </>
  );
}