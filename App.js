import { useState } from "react";

const MAK_GOLD = "#FFD700";
const MAK_MAROON = "#8B0000";
const MAK_DARK = "#0a0a0a";
const MAK_CARD = "#141414";

const sports = [
  { name: "Football", icon: "⚽", color: "#2ecc71" },
  { name: "Rugby", icon: "🏉", color: "#e74c3c" },
  { name: "Basketball", icon: "🏀", color: "#e67e22" },
  { name: "Hockey", icon: "🏑", color: "#3498db" },
  { name: "Handball", icon: "🤾", color: "#9b59b6" },
  { name: "Swimming", icon: "🏊", color: "#1abc9c" },
  { name: "Woodball", icon: "🪵", color: "#a0522d" },
  { name: "Volleyball", icon: "🏐", color: "#f1c40f" },
  { name: "Netball", icon: "🎯", color: "#e91e63" },
  { name: "Athletics", icon: "🏃", color: "#ff5722" },
  { name: "Tennis", icon: "🎾", color: "#cddc39" },
  { name: "Badminton", icon: "🏸", color: "#00bcd4" },
  { name: "Table Tennis", icon: "🏓", color: "#ff9800" },
  { name: "Chess", icon: "♟️", color: "#607d8b" },
  { name: "Squash", icon: "🎱", color: "#795548" },
  { name: "Karate", icon: "🥋", color: "#f44336" },
];

const teams = [
  { name: "Mak Stingers", sport: "Hockey (Men)", badge: "🐝", wins: 12, draws: 2, losses: 3, color: "#FFD700" },
  { name: "Mak Eagles", sport: "Hockey (Women) / Basketball", badge: "🦅", wins: 10, draws: 4, losses: 2, color: "#3498db" },
  { name: "Mak Queens", sport: "Handball (Women)", badge: "👑", wins: 8, draws: 3, losses: 4, color: "#9b59b6" },
  { name: "Mak Warriors", sport: "Rugby (Men)", badge: "⚔️", wins: 9, draws: 1, losses: 5, color: "#e74c3c" },
  { name: "Mak Swim Team", sport: "Swimming", badge: "🌊", wins: 15, draws: 0, losses: 2, color: "#1abc9c" },
  { name: "Mak Woodballers", sport: "Woodball", badge: "🪵", wins: 7, draws: 2, losses: 3, color: "#a0522d" },
];

const fixtures = [
  { date: "Sat 10 May", time: "14:00", home: "Mak Stingers", away: "KHC Originals", sport: "Hockey", venue: "Lugogo Hockey Stadium", status: "upcoming" },
  { date: "Sat 10 May", time: "16:00", home: "Mak Eagles", away: "Weatherhead HC", sport: "Hockey", venue: "Lugogo Hockey Stadium", status: "upcoming" },
  { date: "Sun 11 May", time: "10:00", home: "Mak Queens", away: "Police (W)", sport: "Handball", venue: "Old Kampala Arena", status: "upcoming" },
  { date: "Sun 11 May", time: "15:00", home: "Mak Warriors", away: "Impis RFC", sport: "Rugby", venue: "Kyadondo Rugby Grounds", status: "upcoming" },
  { date: "Sat 3 May", time: "09:00", home: "Mak Eagles", away: "KU Eagles", sport: "Basketball", venue: "Nakivubo Court Two", status: "result", homeScore: 78, awayScore: 65 },
  { date: "Sat 26 Apr", time: "14:00", home: "Wananchi HDF", away: "Mak Eagles", sport: "Hockey", venue: "Lugogo Hockey Stadium", status: "result", homeScore: 1, awayScore: 3 },
  { date: "Sat 25 Apr", time: "14:30", home: "Mak Queens", away: "Soroti Natives", sport: "Handball", venue: "Old Kampala Arena", status: "result", homeScore: 28, awayScore: 19 },
];

const news = [
  { title: "🏊 CHAMPIONS! Mak Swim Team Wins Inter-University Swimming Championships", date: "May 4, 2026", tag: "Achievement", excerpt: "Our swimmers dominated the pool and brought the trophy home to the Hill!", icon: "🏆" },
  { title: "🥇 Guma George & Kikulwe Robert Win Gold at Kyambogo Open Woodball", date: "May 2, 2026", tag: "Achievement", excerpt: "The duo clinched gold in the Men's Double Stroke Competition at Peace Park.", icon: "🥇" },
  { title: "🏑 Mak Eagles Win 3-1 Against Wananchi HDF in UHA Uganda Cup", date: "Apr 26, 2026", tag: "Result", excerpt: "A dominant display from the Eagles in Round 1 Leg 1 of the Uganda Cup.", icon: "🦅" },
  { title: "📋 92nd Games Union Publicity Team Officially Unveiled", date: "Apr 25, 2026", tag: "Announcement", excerpt: "Meet the team behind the scenes keeping you informed all year long.", icon: "📢" },
  { title: "🤾 Mak Queens Dominate Day 1 of Uganda Handball Super League 2026", date: "Apr 25, 2026", tag: "Result", excerpt: "Queens beat Soroti Natives 28-19 in a commanding opening performance.", icon: "👑" },
];

const athletes = [
  { name: "Guma George", sport: "Woodball", achievement: "Gold Medalist – Kyambogo Open 2026", initials: "GG", color: "#a0522d" },
  { name: "Kikulwe Robert", sport: "Woodball", achievement: "Gold Medalist – Kyambogo Open 2026", initials: "KR", color: "#a0522d" },
  { name: "Mak Swim Team", sport: "Swimming", achievement: "Inter-University Champions 2026", initials: "MS", color: "#1abc9c" },
  { name: "Mak Eagles", sport: "Hockey / Basketball", achievement: "UHA Uganda Cup – Round 1 Winners", initials: "ME", color: "#3498db" },
  { name: "Mak Queens", sport: "Handball", achievement: "Super League 2026 – Opening Day Win", initials: "MQ", color: "#9b59b6" },
];

const tagColors = {
  Achievement: "#FFD700",
  Result: "#2ecc71",
  Announcement: "#3498db",
};

export default function App() {
  const [activeTab, setActiveTab] = useState("home");
  const [selectedSport, setSelectedSport] = useState(null);
  const [fixtureFilter, setFixtureFilter] = useState("all");

  const tabs = [
    { id: "home", icon: "🏠", label: "Home" },
    { id: "fixtures", icon: "📅", label: "Fixtures" },
    { id: "teams", icon: "🛡️", label: "Teams" },
    { id: "sports", icon: "🎽", label: "Sports" },
    { id: "news", icon: "📰", label: "News" },
    { id: "athletes", icon: "⭐", label: "Athletes" },
  ];

  const filteredFixtures = fixtureFilter === "all"
    ? fixtures
    : fixtures.filter(f => f.status === fixtureFilter);

  return (
    <div style={{
      fontFamily: "'Georgia', serif",
      background: MAK_DARK,
      minHeight: "100vh",
      color: "#fff",
      maxWidth: 480,
      margin: "0 auto",
      position: "relative",
      paddingBottom: 80,
    }}>

      {/* HEADER */}
      <div style={{
        background: `linear-gradient(135deg, ${MAK_MAROON} 0%, #3a0000 50%, #1a0000 100%)`,
        padding: "20px 20px 16px",
        position: "sticky", top: 0, zIndex: 100,
        borderBottom: `2px solid ${MAK_GOLD}`,
        boxShadow: `0 4px 20px rgba(139,0,0,0.5)`,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{
            width: 44, height: 44, borderRadius: "50%",
            background: `linear-gradient(135deg, ${MAK_GOLD}, #b8860b)`,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 22, boxShadow: `0 0 12px ${MAK_GOLD}55`,
          }}>🎓</div>
          <div>
            <div style={{ fontSize: 17, fontWeight: "bold", color: MAK_GOLD, letterSpacing: 1 }}>
              MAKERERE UNIVERSITY
            </div>
            <div style={{ fontSize: 11, color: "#ccc", letterSpacing: 2, textTransform: "uppercase" }}>
              Games Union • 92nd Edition
            </div>
          </div>
        </div>
      </div>

      {/* CONTENT */}
      <div style={{ padding: "16px 16px 0" }}>

        {/* ───── HOME ───── */}
        {activeTab === "home" && (
          <div>
            {/* Hero Banner */}
            <div style={{
              background: `linear-gradient(135deg, ${MAK_MAROON}, #3a0000)`,
              borderRadius: 16, padding: "24px 20px",
              marginBottom: 20,
              border: `1px solid ${MAK_GOLD}44`,
              position: "relative", overflow: "hidden",
            }}>
              <div style={{
                position: "absolute", top: -20, right: -20,
                fontSize: 100, opacity: 0.07,
              }}>🏆</div>
              <div style={{ fontSize: 13, color: MAK_GOLD, letterSpacing: 2, marginBottom: 6, textTransform: "uppercase" }}>
                Welcome to
              </div>
              <div style={{ fontSize: 26, fontWeight: "bold", color: "#fff", lineHeight: 1.2, marginBottom: 8 }}>
                The Official<br />Games Union App
              </div>
              <div style={{ fontSize: 13, color: "#bbb", marginBottom: 16 }}>
                Your home for all Makerere sports — fixtures, results, teams & more.
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <button onClick={() => setActiveTab("fixtures")} style={{
                  background: MAK_GOLD, color: "#000", border: "none",
                  borderRadius: 20, padding: "8px 16px", fontSize: 12,
                  fontWeight: "bold", cursor: "pointer",
                }}>View Fixtures →</button>
                <button onClick={() => setActiveTab("news")} style={{
                  background: "transparent", color: MAK_GOLD, border: `1px solid ${MAK_GOLD}`,
                  borderRadius: 20, padding: "8px 16px", fontSize: 12,
                  cursor: "pointer",
                }}>Latest News</button>
              </div>
            </div>

            {/* Quick Stats */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginBottom: 20 }}>
              {[
                { label: "Sports", value: "16+", icon: "🎽" },
                { label: "Teams", value: "6", icon: "🛡️" },
                { label: "Trophies", value: "3+", icon: "🏆" },
              ].map((s, i) => (
                <div key={i} style={{
                  background: MAK_CARD, borderRadius: 12, padding: "14px 10px",
                  textAlign: "center", border: `1px solid #222`,
                }}>
                  <div style={{ fontSize: 24 }}>{s.icon}</div>
                  <div style={{ fontSize: 22, fontWeight: "bold", color: MAK_GOLD }}>{s.value}</div>
                  <div style={{ fontSize: 11, color: "#888" }}>{s.label}</div>
                </div>
              ))}
            </div>

            {/* Latest News Preview */}
            <div style={{ marginBottom: 20 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                <div style={{ fontSize: 15, fontWeight: "bold", color: MAK_GOLD }}>📰 Latest News</div>
                <button onClick={() => setActiveTab("news")} style={{
                  background: "none", border: "none", color: "#888", fontSize: 12, cursor: "pointer"
                }}>See all →</button>
              </div>
              {news.slice(0, 3).map((n, i) => (
                <div key={i} style={{
                  background: MAK_CARD, borderRadius: 12, padding: "14px",
                  marginBottom: 10, border: `1px solid #1e1e1e`,
                  borderLeft: `3px solid ${tagColors[n.tag] || MAK_GOLD}`,
                }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                    <span style={{
                      background: tagColors[n.tag] + "22", color: tagColors[n.tag],
                      fontSize: 10, padding: "2px 8px", borderRadius: 20, fontWeight: "bold",
                    }}>{n.tag}</span>
                    <span style={{ fontSize: 10, color: "#666" }}>{n.date}</span>
                  </div>
                  <div style={{ fontSize: 13, fontWeight: "bold", color: "#fff", marginBottom: 4 }}>{n.title}</div>
                  <div style={{ fontSize: 12, color: "#999" }}>{n.excerpt}</div>
                </div>
              ))}
            </div>

            {/* Upcoming Fixtures Preview */}
            <div style={{ marginBottom: 20 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                <div style={{ fontSize: 15, fontWeight: "bold", color: MAK_GOLD }}>📅 Upcoming Fixtures</div>
                <button onClick={() => setActiveTab("fixtures")} style={{
                  background: "none", border: "none", color: "#888", fontSize: 12, cursor: "pointer"
                }}>See all →</button>
              </div>
              {fixtures.filter(f => f.status === "upcoming").slice(0, 3).map((f, i) => (
                <div key={i} style={{
                  background: MAK_CARD, borderRadius: 12, padding: "12px 14px",
                  marginBottom: 8, border: "1px solid #1e1e1e",
                  display: "flex", justifyContent: "space-between", alignItems: "center",
                }}>
                  <div>
                    <div style={{ fontSize: 12, color: MAK_GOLD, marginBottom: 2 }}>{f.sport}</div>
                    <div style={{ fontSize: 13, fontWeight: "bold" }}>{f.home} vs {f.away}</div>
                    <div style={{ fontSize: 11, color: "#666" }}>📍 {f.venue}</div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontSize: 12, color: "#fff", fontWeight: "bold" }}>{f.time}</div>
                    <div style={{ fontSize: 10, color: "#888" }}>{f.date}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ───── FIXTURES ───── */}
        {activeTab === "fixtures" && (
          <div>
            <div style={{ fontSize: 20, fontWeight: "bold", color: MAK_GOLD, marginBottom: 16 }}>📅 Fixtures & Results</div>
            <div style={{ display: "flex", gap: 8, marginBottom: 16, overflowX: "auto", paddingBottom: 4 }}>
              {[["all", "All"], ["upcoming", "Upcoming"], ["result", "Results"]].map(([val, label]) => (
                <button key={val} onClick={() => setFixtureFilter(val)} style={{
                  background: fixtureFilter === val ? MAK_GOLD : MAK_CARD,
                  color: fixtureFilter === val ? "#000" : "#888",
                  border: "none", borderRadius: 20, padding: "6px 16px",
                  fontSize: 12, fontWeight: "bold", cursor: "pointer", whiteSpace: "nowrap",
                }}>{label}</button>
              ))}
            </div>
            {filteredFixtures.map((f, i) => (
              <div key={i} style={{
                background: MAK_CARD, borderRadius: 14, padding: "16px",
                marginBottom: 12, border: `1px solid ${f.status === "upcoming" ? "#333" : "#1e2e1e"}`,
                borderLeft: `3px solid ${f.status === "upcoming" ? MAK_GOLD : "#2ecc71"}`,
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                  <span style={{
                    background: f.status === "upcoming" ? MAK_GOLD + "22" : "#2ecc7122",
                    color: f.status === "upcoming" ? MAK_GOLD : "#2ecc71",
                    fontSize: 10, padding: "2px 8px", borderRadius: 20, fontWeight: "bold",
                  }}>{f.status === "upcoming" ? "UPCOMING" : "RESULT"}</span>
                  <span style={{ fontSize: 11, color: "#888" }}>{f.sport}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                  <div style={{ fontSize: 14, fontWeight: "bold", flex: 1 }}>{f.home}</div>
                  <div style={{
                    background: f.status === "result" ? "#1a1a1a" : "transparent",
                    border: f.status === "result" ? "1px solid #333" : "none",
                    borderRadius: 8, padding: "4px 12px", textAlign: "center", minWidth: 60,
                  }}>
                    {f.status === "result"
                      ? <span style={{ fontSize: 18, fontWeight: "bold", color: MAK_GOLD }}>{f.homeScore} - {f.awayScore}</span>
                      : <span style={{ fontSize: 12, color: "#888" }}>VS</span>}
                  </div>
                  <div style={{ fontSize: 14, fontWeight: "bold", flex: 1, textAlign: "right" }}>{f.away}</div>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ fontSize: 11, color: "#666" }}>📍 {f.venue}</span>
                  <span style={{ fontSize: 11, color: "#666" }}>{f.date} • {f.time}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ───── TEAMS ───── */}
        {activeTab === "teams" && (
          <div>
            <div style={{ fontSize: 20, fontWeight: "bold", color: MAK_GOLD, marginBottom: 16 }}>🛡️ Our Teams</div>
            {teams.map((t, i) => (
              <div key={i} style={{
                background: MAK_CARD, borderRadius: 14, padding: "16px",
                marginBottom: 12, border: `1px solid #1e1e1e`,
                borderLeft: `4px solid ${t.color}`,
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
                  <div style={{
                    width: 48, height: 48, borderRadius: "50%",
                    background: t.color + "22", border: `2px solid ${t.color}`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 24,
                  }}>{t.badge}</div>
                  <div>
                    <div style={{ fontSize: 16, fontWeight: "bold", color: "#fff" }}>{t.name}</div>
                    <div style={{ fontSize: 12, color: "#888" }}>{t.sport}</div>
                  </div>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
                  {[["Wins", t.wins, "#2ecc71"], ["Draws", t.draws, MAK_GOLD], ["Losses", t.losses, "#e74c3c"]].map(([label, val, col], j) => (
                    <div key={j} style={{
                      background: "#0a0a0a", borderRadius: 8, padding: "8px",
                      textAlign: "center",
                    }}>
                      <div style={{ fontSize: 18, fontWeight: "bold", color: col }}>{val}</div>
                      <div style={{ fontSize: 10, color: "#666" }}>{label}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ───── SPORTS ───── */}
        {activeTab === "sports" && (
          <div>
            <div style={{ fontSize: 20, fontWeight: "bold", color: MAK_GOLD, marginBottom: 4 }}>🎽 Sports at Makerere</div>
            <div style={{ fontSize: 13, color: "#888", marginBottom: 16 }}>All sports offered by the Games Union</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
              {sports.map((s, i) => (
                <div key={i} onClick={() => setSelectedSport(selectedSport === s.name ? null : s.name)} style={{
                  background: selectedSport === s.name ? s.color + "22" : MAK_CARD,
                  border: `1px solid ${selectedSport === s.name ? s.color : "#1e1e1e"}`,
                  borderRadius: 12, padding: "14px 8px",
                  textAlign: "center", cursor: "pointer",
                  transition: "all 0.2s",
                }}>
                  <div style={{ fontSize: 28, marginBottom: 4 }}>{s.icon}</div>
                  <div style={{ fontSize: 11, color: selectedSport === s.name ? s.color : "#ccc", fontWeight: "bold" }}>{s.name}</div>
                </div>
              ))}
            </div>
            {selectedSport && (
              <div style={{
                background: MAK_CARD, borderRadius: 14, padding: 16,
                marginTop: 16, border: `1px solid ${MAK_GOLD}44`,
              }}>
                <div style={{ fontSize: 14, fontWeight: "bold", color: MAK_GOLD }}>
                  {sports.find(s => s.name === selectedSport)?.icon} {selectedSport}
                </div>
                <div style={{ fontSize: 12, color: "#999", marginTop: 6 }}>
                  Represented by Makerere University Games Union. Tap another sport to explore.
                </div>
              </div>
            )}
          </div>
        )}

        {/* ───── NEWS ───── */}
        {activeTab === "news" && (
          <div>
            <div style={{ fontSize: 20, fontWeight: "bold", color: MAK_GOLD, marginBottom: 16 }}>📰 News & Announcements</div>
            {news.map((n, i) => (
              <div key={i} style={{
                background: MAK_CARD, borderRadius: 14, padding: "16px",
                marginBottom: 12, border: `1px solid #1e1e1e`,
                borderLeft: `3px solid ${tagColors[n.tag] || MAK_GOLD}`,
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                  <span style={{
                    background: tagColors[n.tag] + "22", color: tagColors[n.tag],
                    fontSize: 10, padding: "2px 8px", borderRadius: 20, fontWeight: "bold",
                  }}>{n.tag}</span>
                  <span style={{ fontSize: 10, color: "#555" }}>{n.date}</span>
                </div>
                <div style={{ fontSize: 26, marginBottom: 8 }}>{n.icon}</div>
                <div style={{ fontSize: 14, fontWeight: "bold", color: "#fff", marginBottom: 6, lineHeight: 1.4 }}>{n.title}</div>
                <div style={{ fontSize: 12, color: "#999", lineHeight: 1.5 }}>{n.excerpt}</div>
              </div>
            ))}
          </div>
        )}

        {/* ───── ATHLETES ───── */}
        {activeTab === "athletes" && (
          <div>
            <div style={{ fontSize: 20, fontWeight: "bold", color: MAK_GOLD, marginBottom: 4 }}>⭐ Athlete Spotlight</div>
            <div style={{ fontSize: 13, color: "#888", marginBottom: 16 }}>Celebrating Makerere's finest</div>
            {athletes.map((a, i) => (
              <div key={i} style={{
                background: MAK_CARD, borderRadius: 14, padding: "16px",
                marginBottom: 12, border: `1px solid #1e1e1e`,
                display: "flex", alignItems: "center", gap: 14,
              }}>
                <div style={{
                  width: 54, height: 54, borderRadius: "50%",
                  background: `linear-gradient(135deg, ${a.color}, ${a.color}88)`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 18, fontWeight: "bold", color: "#fff", flexShrink: 0,
                  border: `2px solid ${a.color}`,
                }}>{a.initials}</div>
                <div>
                  <div style={{ fontSize: 15, fontWeight: "bold", color: "#fff" }}>{a.name}</div>
                  <div style={{ fontSize: 12, color: a.color, marginBottom: 4 }}>{a.sport}</div>
                  <div style={{
                    fontSize: 11, color: "#999", background: "#0a0a0a",
                    borderRadius: 6, padding: "3px 8px", display: "inline-block",
                  }}>🏆 {a.achievement}</div>
                </div>
              </div>
            ))}
            <div style={{
              background: `linear-gradient(135deg, ${MAK_MAROON}44, #3a000044)`,
              borderRadius: 14, padding: 16, textAlign: "center",
              border: `1px solid ${MAK_GOLD}33`, marginTop: 8,
            }}>
              <div style={{ fontSize: 20, marginBottom: 6 }}>🌟</div>
              <div style={{ fontSize: 14, fontWeight: "bold", color: MAK_GOLD }}>Athlete of the Month</div>
              <div style={{ fontSize: 12, color: "#888", marginTop: 4 }}>
                Coming every month — nominations open!
              </div>
            </div>
          </div>
        )}

      </div>

      {/* BOTTOM NAV */}
      <div style={{
        position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)",
        width: "100%", maxWidth: 480,
        background: "#0d0d0d",
        borderTop: `2px solid ${MAK_GOLD}55`,
        display: "flex", justifyContent: "space-around", padding: "8px 0 12px",
        zIndex: 200,
      }}>
        {tabs.map(tab => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id)} style={{
            background: "none", border: "none", cursor: "pointer",
            display: "flex", flexDirection: "column", alignItems: "center", gap: 2,
            padding: "4px 8px",
          }}>
            <div style={{
              fontSize: 20,
              filter: activeTab === tab.id ? "none" : "grayscale(1) opacity(0.4)",
            }}>{tab.icon}</div>
            <div style={{
              fontSize: 9, color: activeTab === tab.id ? MAK_GOLD : "#555",
              fontWeight: activeTab === tab.id ? "bold" : "normal",
              letterSpacing: 0.5, textTransform: "uppercase",
            }}>{tab.label}</div>
            {activeTab === tab.id && (
              <div style={{
                width: 4, height: 4, borderRadius: "50%",
                background: MAK_GOLD, marginTop: 1,
              }} />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
