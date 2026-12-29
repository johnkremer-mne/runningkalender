import { races, getRaceSlug } from "@/lib/races"
import { notFound } from "next/navigation"

export default async function RacePage({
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

  return (
    <main className="min-h-screen p-8">
      <h1 className="text-4xl font-bold">{race.name}</h1>
      <p className="mt-4">{race.date}</p>
      <p>{race.location}</p>
      {race.distance && <p>{race.distance}</p>}

      {race.link && (
        <a
          href={race.link}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-block rounded-lg bg-orange-500 px-6 py-3 font-bold text-white"
        >
          Visit Official Website ↗
        </a>
      )}
    </main>
  )
}