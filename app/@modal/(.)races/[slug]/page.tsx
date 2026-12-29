import { races, getRaceSlug } from "@/lib/races"
import { notFound } from "next/navigation"

export default async function RaceModal({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params

  const race = races.find(
    (race) => getRaceSlug(race) === slug
  )

  if (!race) {
    notFound()
  }

  const badgeColor = (type: string) => {
    if (type === "road") return "#2563eb"
    if (type === "trail") return "#16a34a"
    if (type === "ultra") return "#dc2626"
    if (type === "multi-stage-trail") return "#9333ea"
    return "#999"
  }

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.65)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 1000,
        padding: 20,
      }}
    >
      <div
        style={{
          background: "white",
          borderRadius: 18,
          padding: 30,
          maxWidth: 500,
          width: "100%",
          textAlign: "center",
          position: "relative",
          boxShadow: "0 10px 40px rgba(0,0,0,0.25)",
        }}
      >
        <a
          href="/"
          style={{
            position: "absolute",
            top: 12,
            right: 15,
            fontSize: 26,
            textDecoration: "none",
            color: "black",
          }}
        >
          ×
        </a>

        <h2 style={{ fontSize: 26, marginBottom: 20 }}>
          {race.name}
        </h2>

        <p>📅 {race.displayDate || new Date(race.date).toLocaleDateString("en-GB")}</p>
        <p>📍 {race.location}</p>
        <p>📏 {race.distance || "TBA"}</p>

        <div
          style={{
            display: "inline-block",
            marginTop: 10,
            padding: "5px 12px",
            borderRadius: 999,
            background: badgeColor(race.type),
            color: "white",
            fontSize: 12,
          }}
        >
          {race.type}
        </div>

        {race.link && (
          <a
            href={race.link}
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
              fontWeight: 700,
            }}
          >
            Visit Official Website ↗
          </a>
        )}
      </div>
    </div>
  )
}