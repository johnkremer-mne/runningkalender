"use client"

import { useState } from "react"

type Race = {
  name: string
  date: string
  displayDate?: string
  location: string
  type: "road" | "trail" | "ultra" | "multi-stage-trail"
  distance?: string
  link?: string
}

export default function Home() {
  const [search, setSearch] = useState("")
 const [filter, setFilter] =
  useState<"all" | "road" | "trail" | "ultra" | "multi-stage-trail">("all")

const [distanceFilter, setDistanceFilter] = useState("all")
  const [lang, setLang] = useState<"en" | "rs">("en")
  const [message, setMessage] = useState("")
const [selectedRace, setSelectedRace] = useState<Race | null>(null)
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

 const races: Race[] = [
  { name: "Kapetanov Trail", date: "2027-01-17", displayDate: "17 Jan 2027", location: "Kumbor, HN", type: "trail", distance: "8K", link: "https://live.3hercegnovi.me/event/CPT27/register" },

  { name: "Podgorička Desetka", date: "2026-01-25", displayDate: "25 Jan 2026", location: "Podgorica", type: "road", distance: "10K", link: "https://live.3hercegnovi.me/event/PD26/register" },

  { name: "LoveRun Podgorica", date: "2027-02-7", displayDate: "7 Feb 2027", location: "Podgorica", type: "road", distance: "5K / 10K", link: "https://live.3hercegnovi.me/event/LR27/register" },

  { name: "Durmitor Winter Run", date: "2027-02-27", displayDate: "27 Feb 2027", location: "Žabljak", type: "trail", distance: "11K", link: "https://durmitorsky.run/course/winter-race" },

  { name: "Ultra-maraton Montenegro 2026", date: "2026-03-29", displayDate: "29 Mar 2026", location: "Podgorica", type: "ultra", distance: "3K / 5K / 10K / 21K / 50K", link: "https://live.3hercegnovi.me/event/PUM26/register" },

  { name: "Riverside Run", date: "2026-04-05", displayDate: "5 Apr 2026", location: "Danilovgrad", type: "road", distance: "21K", link: "https://live.3hercegnovi.me/event/DG26/register" },

  { name: "Ostrog Half Marathon", date: "2027-04-11", displayDate: "11 Apr 2027", location: "Nikšić", type: "road", distance: "21K", link: "https://ostroskipolumaraton.com/" },

  { name: "BU2 Island Mini Trail", date: "2026-04-19", displayDate: "19 Apr 2026", location: "Budva", type: "trail", distance: "2.88K / 5.8K", link: "https://budva3.me/bu2-island-mini-trail-2026/" },

  { name: "Boka Bay Trail", date: "2027-04-24", displayDate: "24–25 Apr 2027", location: "Kotor", type: "trail", distance: "7.5K / 16K / 34K / 60K / 83K", link: "https://www.bokabaytrail.com" },

  { name: "Last One Standing", date: "2026-05-09", displayDate: "9 May 2026", location: "Podgorica", type: "ultra", distance: "Backyard", link: "https://lastonestanding.run/" },

  { name: "Bijelo Polje Half Marathon", date: "2026-05-21", displayDate: "21 May 2026", location: "Bijelo Polje", type: "road", distance: "Kids / 21.1K", link: "https://runtrace.net/?event=bp2026" },

  { name: "One Run Montenegro", date: "2026-05-23", displayDate: "23 May 2026", location: "Herceg Novi", type: "road", distance: "1K / 5K / 10K / 21K", link: "https://onerunmontenegro.com/" },

  { name: "Plav Run", date: "2026-05-30", displayDate: "30 May 2026", location: "Plav", type: "road", distance: "5K / 10K / 21K", link: "https://plav.run/" },

  { name: "Lovćen Trail Run", date: "2026-05-30", displayDate: "30 May 2026", location: "Cetinje", type: "trail", distance: "6K / 20K / 38K", link: "https://cetinjetravel.wixstudio.com/website-24/blank" },

  { name: "Sinjavina Skyrace", date: "2026-06-06", displayDate: "6 Jun 2026", location: "Mojkovac", type: "trail", distance: "10K / 40K", link: "https://sinjavinaskyrace.me/" },

  { name: "Summer Race Plužine", date: "2026-06-27", displayDate: "27 Jun 2026", location: "Plužine", type: "road", distance: "6K", link: "https://live.3hercegnovi.me/event/SR26" },

  { name: "Last One Alive", date: "2026-06-27", displayDate: "27 Jun 2026", location: "Gusinje", type: "ultra", distance: "Backyard", link: "https://www.facebook.com/profile.php?id=61560225414312&ref=PROFILE_EDIT_xav_ig_profile_page_web#" },

  { name: "Durmitor Trail Run", date: "2026-07-10", displayDate: "11–12 Jul 2026", location: "Žabljak", type: "trail", distance: "5K / 10K / 21K / 42K / 65K", link: "https://www.durmitortrail.run/" },

  { name: "Bjelasica Trail", date: "2026-08-08", displayDate: "8–9 Aug 2026", location: "Kolašin", type: "trail", distance: "12K / 23K / 40K / 60K", link: "https://bjelasicatrail.me" },

  { name: "Berane Run", date: "2026-08-15", displayDate: "16 Aug 2026", location: "Berane", type: "road", distance: "3K / 6K / 21K", link: "https://berane.run/" },

  { name: "Vučje Mountain Run", date: "2026-08-23", displayDate: "23 Aug 2026", location: "Vučje", type: "trail", distance: "6K / 8K", link: "https://live.3hercegnovi.me/event/VMR26/register" },

  { name: "Durmitor Sky Race", date: "2026-09-05", displayDate: "5 Sep 2026", location: "Žabljak", type: "trail", distance: "16K / 33K", link: "https://durmitorsky.run/" },

  { name: "Durrador Urban OCR", date: "2026-09-05", displayDate: "5 Sep 2026", location: "Nikšić", type: "trail", distance: "10K", link: "https://www.facebook.com/durrador/?locale=sr_RS" },

  { name: "Global Limits - Peaks of the Balkan", date: "2026-09-11", displayDate: "11–19 Sep 2026", location: "Plav", type: "multi-stage-trail", distance: "200K (6 Stages)", link: "https://www.global-limits.com/peaks-of-the-balkan" },

  { name: "Nikšić Liberation Race", date: "2026-09-13", displayDate: "13 Sep 2026", location: "Nikšić", type: "road", distance: "3.2K / 6.5K", link: "https://www.3hn.live/event/NK26/participants" },

  { name: "Prokletije Trail", date: "2026-09-19", displayDate: "19 Sep 2026", location: "Plav", type: "trail", distance: "10K / 29K / 50K", link: "https://www.avaibooksports.com/inscripcion/prokletije-trail-2026/" },

  { name: "Croatia–Montenegro Trail Challenge", date: "2026-09-20", displayDate: "20–26 Sep 2026", location: "Dubrovnik", type: "multi-stage-trail", distance: "96K (5 Stages)", link: "https://www.trailtobealive.fr/croatie-montenegro-trail-challenge/" },

  { name: "Fun Run Gorica", date: "2026-10-04", displayDate: "4 Oct 2026", location: "Podgorica", type: "road", distance: "10K", link: "https://live.3hercegnovi.me/event/FRG26/register" },

  { name: "Herceg Novi Liberation Race", date: "2026-10-25", displayDate: "25 Oct 2026", location: "Herceg Novi", type: "road", distance: "5K", link: "https://api.3hn.live/event/TO26/register" },

  { name: "Podgorica Millennium Run", date: "2027-11-07", displayDate: "7 Nov 2027", location: "Podgorica", type: "road", distance: "5K / 10K / 21K / 42K", link: "https://www.podgorica.run/" },

  { name: "Cetinje Liberation Race", date: "2026-11-12", displayDate: "12 Nov 2026", location: "Cetinje", type: "road", distance: "4K", link: "https://www.cetinje.me/cetinje/site_mne/public/index.php/index/artikli?id=3521" },

  { name: "Lovćen SkyRace", date: "2026-11-28", displayDate: "28 Nov 2026", location: "Kotor", type: "trail", distance: "30K / 2200m+", link: "https://ssklovcenkotor.com/" },

  { name: "Festive Run 2026", date: "2026-12-06", displayDate: "6 Dec 2026", location: "Luštica Bay, Tivat", type: "road", distance: "Kids / 5K", link: "https://live.3hercegnovi.me/event/FR26/register" },

  { name: "Boka Marathon", date: "2027-11-12", displayDate: "11–12 Dec 2027", location: "Tivat–Kotor", type: "road", distance: "5K / 10K / 21K / 42K", link: "https://bokamarathon.com/" },

  { name: "Podgorica Liberation Race", date: "2026-12-18", displayDate: "18 Dec 2026", location: "Podgorica", type: "road", distance: "3K / 5K", link: "https://sport.podgorica.me/decembar-u-podgorici-jos-jednom-u-znaku-sporta/" },

  { name: "Adria Motion", date: "2026-12-27", displayDate: "27 Dec 2026", location: "Budva", type: "road", distance: "5K / 10K", link: "https://www.avaibooksports.com/inscripcion/adria-motion-2026/" },

  { name: "Portonovi New Year's Run", date: "2027-01-02", displayDate: "2 Jan 2027", location: "Portonovi, HN", type: "road", distance: "Kids / 5K", link: "https://live.3hercegnovi.me/event/NY27/register" },
];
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
 <div
  key={i}
  onClick={() => setSelectedRace(race)}
  style={{ cursor: "pointer" }}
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
            </div>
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

    <div style={{ background: "#f4f5f7", minHeight: "100vh", padding: 20 }}>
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
  <div
  onClick={() => setSelectedRace(nextRace)}
  style={{ cursor: "pointer" }}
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
          </div>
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

    {selectedRace && (
      <div
        onClick={() => setSelectedRace(null)}
        style={{
          position: "fixed",
          inset: 0,
          background: "rgba(0,0,0,0.65)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          zIndex: 1000,
          padding: 20
        }}
      >
        <div
          onClick={(e) => e.stopPropagation()}
          style={{
            background: "white",
            borderRadius: 18,
            padding: 30,
            maxWidth: 500,
            width: "100%",
            textAlign: "center",
            position: "relative",
            boxShadow: "0 10px 40px rgba(0,0,0,0.25)"
          }}
        >
          <button
            onClick={() => setSelectedRace(null)}
            style={{
              position: "absolute",
              top: 12,
              right: 15,
              border: "none",
              background: "none",
              fontSize: 26,
              cursor: "pointer"
            }}
          >
            ×
          </button>

          <h2 style={{ fontSize: 26, marginBottom: 20 }}>
            {selectedRace.name}
          </h2>

          <p>📅 {selectedRace.displayDate || new Date(selectedRace.date).toLocaleDateString("en-GB")}</p>
          <p>📍 {selectedRace.location}</p>
          <p>📏 {selectedRace.distance || "TBA"}</p>

          <div
            style={{
              display: "inline-block",
              marginTop: 10,
              padding: "5px 12px",
              borderRadius: 999,
              background: badgeColor(selectedRace.type),
              color: "white",
              fontSize: 12
            }}
          >
            {selectedRace.type}
          </div>

          {selectedRace.link && (
            <a
              href={selectedRace.link}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "block",
                marginTop: 25,
                padding: 14,
                background: "linear-gradient(135deg,#ff4d4d,#ff7a00)",
                color: "white",
                borderRadius: 10,
                textDecoration: "none",
                fontWeight: 700
              }}
            >
              Visit Official Website ↗
            </a>
          )}
        </div>
      </div>
    )}
  </>
)
}