"use client"

import { useState } from "react"
import Link from "next/link"
import { races, type Race, getRaceSlug } from "@/lib/races"



export default function Home() {
  const [search, setSearch] = useState("")
 const [filter, setFilter] =
  useState<"all" | "road" | "trail" | "ultra" | "multi-stage-trail">("all")

const [distanceFilter, setDistanceFilter] = useState("all")
  const [lang, setLang] = useState<"en" | "rs">("en")
  const [message, setMessage] = useState("")

const handleSend = async () => {
  await fetch("https://formspree.io/f/xrejbqyk", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      message: message,
    }),
  })

  setMessage("")
  alert("Message sent 🙌")
}

  const t = {
    en: {
      upcoming: "🔥 Upcoming Races",
      past: "📦 Past Races",
      search: "Search races...",
      all: "All",
      road: "Road",
      trail: "Trail",
      ultra: "Ultra",
      next: "Next Race",
      discover: "Discover trail, road & ultra races across Montenegro",
    },
    rs: {
      upcoming: "🔥 Predstojeće trke",
      past: "📦 Prošle trke",
      search: "Pretraži trke...",
      all: "Sve",
      road: "Cesta",
      trail: "Trail",
      ultra: "Ultra",
      next: "🔥 Sledeća trka",
      discover: "Otkrij trail, drumske i ultra trke na Crna Gora",
    },
  }

 
  const today = new Date()
  today.setHours(0,0,0,0)

const badgeColor = (type: string) => {
  if (type === "road") return "#2563eb"
  if (type === "trail") return "#16a34a"
  if (type === "ultra") return "#dc2626"
  if (type === "multi-stage-trail") return "#9333ea"
  return "#999"
}
  const getCountdown = (date: string) => {
    const today = new Date()
    const target = new Date(date)

    today.setHours(0, 0, 0, 0)
    target.setHours(0, 0, 0, 0)

    const diff = target.getTime() - today.getTime()
    const days = Math.round(diff / (1000 * 60 * 60 * 24))

    if (days < 0) return "Happening now / passed"
    if (days === 0) return "Today"
    if (days === 1) return "Tomorrow"
    return `In ${days} days`
  }

const filtered = races
  .filter(r => r.name.toLowerCase().includes(search.toLowerCase()))
  .filter(r => filter === "all" || r.type === filter)
.filter(r => {
  if (distanceFilter === "all") return true

  const distances = (r.distance || "").match(/\d+(?:\.\d+)?\s*k/gi) || []
  const kmValues = distances.map(d => parseFloat(d))

  if (distanceFilter === "ultra") {
    return (
      r.type === "ultra" ||
      r.type === "multi-stage-trail" ||
      kmValues.some(km => km > 45) ||
      (r.distance || "").toLowerCase().includes("backyard")
    )
  }

  const target = Number(distanceFilter.replace("k", ""))

  return kmValues.some(km => {
    if (target === 5) return km > 0 && km <= 5
    if (target === 10) return km > 5 && km <= 10
    if (target === 15) return km > 10 && km <= 15
    if (target === 21) return km > 15 && km <= 21
    if (target === 30) return km > 21 && km <= 30
    if (target === 42) return km > 30 && km <= 45
    return false
  })
})
  .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
  const upcomingAll = filtered.filter(r => {
    const d = new Date(r.date)
    d.setHours(0,0,0,0)
    return d >= today
  })

 const nextRace = upcomingAll.length > 0 ? upcomingAll[0] : null
const upcoming = nextRace
  ? upcomingAll.filter(r => r.name !== nextRace.name)
  : upcomingAll

  const past = filtered.filter(r => {
    const d = new Date(r.date)
    d.setHours(0,0,0,0)
    return d < today
  })

  const groupByMonth = (list: Race[]) => {
    const grouped: Record<string, Race[]> = {}
    list.forEach(r => {
      const month = new Date(r.date).toLocaleString("en-GB", {
        month: "long",
        year: "numeric",
      })
      if (!grouped[month]) grouped[month] = []
      grouped[month].push(r)
    })
    return grouped
  }

  const renderSection = (title: string, data: Record<string, Race[]>) => (
    <div style={{ marginBottom: 50 }}>
      <h2 style={{ fontSize: 32, fontWeight: 700, textAlign: "center", marginBottom: 30 }}>
        {title}
      </h2>

      {Object.entries(data).map(([month, races]) => (
        <div key={month} style={{ marginBottom: 30 }}>
          <h3 style={{ textAlign: "center", color: "#666", marginBottom: 15 }}>
            {month}
          </h3>

          <div style={{ display: "grid", gap: 14 }}>
            {races.map((race, i) => (
<Link
  key={i}
  href={`/races/${getRaceSlug(race)}`}
  style={{
    cursor: "pointer",
    textDecoration: "none",
    color: "inherit"
  }}
>
                <div
                  style={{
                    background: "white",
                    padding: 18,
                    borderRadius: 14,
                    border: "1px solid #eee",
                    cursor: "pointer",
                    textAlign: "center",
                    transition: "all 0.2s ease",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-4px)"
                    e.currentTarget.style.boxShadow = "0 10px 25px rgba(0,0,0,0.12)"
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)"
                    e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.04)"
                  }}
                >
                  <div style={{ fontWeight: 700 }}>{race.name}</div>
                  <div>📅 {race.displayDate || new Date(race.date).toLocaleDateString("en-GB")}</div>
                  <div>📍 {race.location}</div>
                  <div>📏 {race.distance || "TBA"}</div>

                  <div style={{
                    marginTop: 10,
                    display: "inline-block",
                    padding: "4px 10px",
                    borderRadius: 999,
                    background: badgeColor(race.type),
                    color: "white",
                    fontSize: 12,
                  }}>
{race.type}
                  </div>
                </div>
            </Link>
            ))}
          </div>
        </div>
      ))}
    </div>
  )

  const langPack = t[lang]

return (
  <>
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "Montenegro Running Calendar",
          url: "https://runningkalender.vercel.app/",
          description:
            "The complete calendar of trail races, road races and ultra running events in Montenegro.",
        }),
      }}
    />

    <div style={{ background: "#f4f5f7", minHeight: "100vh", padding: 20, color: "#000000" }}>
      <div style={{ maxWidth: 1000, margin: "0 auto" }}>

        <div style={{ textAlign: "right" }}>
          <button onClick={() => setLang(lang === "en" ? "rs" : "en")}>
            {lang === "en" ? "MNE" : "EN"}
          </button>
        </div>

<h1 style={{ fontSize: 42, textAlign: "center" }}>
  Montenegro Running Calendar 2027 🏃‍♂️
</h1>

{nextRace && (
  <Link
    href={`/races/${getRaceSlug(nextRace)}`}
    style={{
      cursor: "pointer",
      textDecoration: "none",
      color: "inherit"
    }}
  >
            <div style={{
              background: "linear-gradient(135deg,#ff4d4d,#ff7a00)",
              color: "black",
              padding: 20,
              borderRadius: 16,
              marginTop: 0,
              textAlign: "center"
            }}>
              <h2 style={{ fontSize: 32, fontWeight: 700, textAlign: "center", marginBottom: 30 }}>
  {langPack.next}
</h2>
<h2 style={{ fontWeight: 700 }}>{nextRace.name}</h2>
<div>📅 {nextRace.displayDate || new Date(nextRace.date).toLocaleDateString("en-GB")}</div>
<div>📍 {nextRace.location}</div>
<div>📏 {nextRace.distance || "TBA"}</div>
<div>⏳ {getCountdown(nextRace.date)}</div>
              
              <div style={{
                marginTop: 10,
                display: "inline-block",
                padding: "4px 10px",
                borderRadius: 999,
                background: badgeColor(nextRace.type),
                fontSize: 12,
              }}>
                {nextRace.type}
              </div>
            </div>
                  </Link>
        )}

        <input
          placeholder={langPack.search}
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ width: "100%", padding: 10, marginTop: 20 }}
        />

<div style={{
  display: "flex",
  justifyContent: "center",
  gap: 10,
  marginTop: 15,
  flexWrap: "wrap"
}}>

  {/* RACE TYPE FILTER */}
  <select
    value={filter}
    onChange={e => setFilter(e.target.value as any)}
    style={{ padding: 10, borderRadius: 8 }}
  >
    <option value="all">All types</option>
    <option value="road">Road</option>
    <option value="trail">Trail</option>
    <option value="ultra">Ultra</option>
  </select>

  {/* DISTANCE FILTER */}
  <select
    value={distanceFilter}
    onChange={e => setDistanceFilter(e.target.value)}
    style={{ padding: 10, borderRadius: 8 }}
  >
<option value="all">All distances</option>
<option value="5k">5K (0–5 km)</option>
<option value="10k">10K (5–10 km)</option>
<option value="15k">15K (10–15 km)</option>
<option value="21k">21K (15–21 km)</option>
<option value="30k">30K (21–30 km)</option>
<option value="42k">42K (30–45 km)</option>
<option value="ultra">50K+ (45+ km)</option>
  </select>

</div>

        {renderSection(langPack.upcoming, groupByMonth(upcoming))}

        {/* MESSAGE BOX (ORANGE + FIXED BUTTON) */}
        <div style={{
          background: "linear-gradient(135deg,#ff4d4d,#ff7a00)",
          color: "white",
          padding: 14,
          borderRadius: 12,
          marginTop: 30,
          border: "1px solid #eee",
          maxWidth: 500,
          marginLeft: "auto",
          marginRight: "auto"
        }}>
          <h3 style={{ textAlign: "center", marginBottom: 10 }}>
            💬 Add race / advertise / feedback
          </h3>

          <textarea
            placeholder="Send message..."
            value={message}
            onChange={e => setMessage(e.target.value)}
            style={{
              width: "100%",
              minHeight: 80,
              padding: 8,
              fontSize: 14
            }}
          />

          <button
            onClick={handleSend}
            style={{
              marginTop: 8,
              width: "100%",
              padding: 10,
              background: "white",
              color: "black",
              borderRadius: 8,
              cursor: "pointer",
              fontSize: 14
            }}
          >
            Send
          </button>
        </div>

        {renderSection(langPack.past, groupByMonth(past))}

     <p style={{ textAlign: "center", color: "#444", maxWidth: 700, margin: "0 auto" }}>
  Find trail races, road races, ultra marathons and mountain running events across
  Montenegro. Updated regularly with official race dates and links.
</p>
<div style={{
  maxWidth: 700,
  margin: "0 auto",
  padding: 20,
  lineHeight: 1.8,
  textAlign: "center",
  color: "#444"
}}>
  <h2>Running Races in Montenegro – Complete Race Calendar 2027</h2>

  <p>
    Looking for running races in Montenegro? Discover the complete
    Montenegro Running Calendar, featuring road races, trail running
    events, mountain races, half marathons, marathons and ultramarathons
    across the country.
  </p>

  <p>
    From the coastal roads of the Adriatic to the mountains of Durmitor,
    Bjelasica, Prokletije and Lovćen, Montenegro offers some of the
    most spectacular running destinations in the Balkans.
  </p>

  <p>
    Whether you are a local runner, an international athlete or visiting
    Montenegro for a running holiday, this calendar helps you find
    upcoming races, compare distances and discover running events
    throughout the year.
  </p>

  <h3>Explore Running Events in Montenegro</h3>

  <ul>
    <li>Road running races and 5K, 10K and 21K events</li>
    <li>Half marathons and marathons</li>
    <li>Trail running and mountain races</li>
    <li>Ultra marathons and backyard ultra events</li>
    <li>Multi-stage trail running events</li>
  </ul>

  <p>
    Our calendar is regularly updated with race dates, locations,
    distances and links to official event registration pages.
  </p>
</div>
      </div>
    </div>

   
  </>
)
}