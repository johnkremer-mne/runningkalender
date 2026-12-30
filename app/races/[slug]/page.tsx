```tsx
import { races, getRaceSlug } from "@/lib/races"
import { notFound } from "next/navigation"
import type { Metadata } from "next"

type Props = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params

  const race = races.find(
    (race) => getRaceSlug(race) === slug
  )

  if (!race) {
    return {
      title: "Race Not Found | Montenegro Running Calendar",
    }
  }

  const year = new Date(race.date).getFullYear()

  const title =
    race.name + " " + year + " | Montenegro Running Calendar"

  const description =
    "Discover " +
    race.name +
    " in Montenegro. Find the race date, location, distance and official event information."

  const raceUrl =
    "https://runningkalender.vercel.app/races/" + slug

  return {
    title: title,
    description: description,
    alternates: {
      canonical: raceUrl,
    },
    openGraph: {
      title: title,
      description: description,
      url: raceUrl,
      type: "website",
    },
  }
}

export default async function RacePage({ params }: Props) {
  const { slug } = await params

  const race = races.find(
    (race) => getRaceSlug(race) === slug
  )

  if (!race) {
    notFound()
  }

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "SportsEvent",
    name: race.name,
    startDate: race.date,
    eventStatus: "https://schema.org/EventScheduled",
    location: {
      "@type": "Place",
      name: race.location,
      address: {
        "@type": "PostalAddress",
        addressCountry: "ME",
      },
    },
    sport: "Running",
    description:
      race.name + " is a running event in Montenegro.",
    url: "https://runningkalender.vercel.app/races/" + slug,
    ...(race.link ? { sameAs: race.link } : {}),
  }

  return (
    <main className="min-h-screen p-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />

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
```