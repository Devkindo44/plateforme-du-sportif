"use client"

import { useState } from "react"

type Platform = {
  key: string
  name: string
  category: string
  description: string
  url: (name: string, sport: string) => string
}

export default function AthleteWebPresence({
  initialFullName = "",
  sport = "",
}: {
  initialFullName?: string
  sport?: string
}) {
  const [queryName, setQueryName] = useState(initialFullName)
  const name = queryName.trim()

  const platforms: Platform[] = [
    {
      key: "google",
      name: "Google",
      category: "Web",
      description: "Recherche générale sur le nom et le sport.",
      url: (n, s) => `https://www.google.com/search?q=${encodeURIComponent(`"${n}" ${s}`)}`,
    },
    {
      key: "news",
      name: "Actualités",
      category: "Web",
      description: "Articles de presse et résultats.",
      url: (n, s) => `https://www.google.com/search?q=${encodeURIComponent(`"${n}" ${s}`)}&tbm=nws`,
    },
    {
      key: "instagram",
      name: "Instagram",
      category: "Réseaux",
      description: "Profil public sur Instagram.",
      url: (n) => `https://www.google.com/search?q=${encodeURIComponent(`site:instagram.com "${n}"`)}`,
    },
    {
      key: "strava",
      name: "Strava",
      category: "Réseaux",
      description: "Activités et performances publiées.",
      url: (n) => `https://www.google.com/search?q=${encodeURIComponent(`site:strava.com/athletes "${n}"`)}`,
    },
    {
      key: "youtube",
      name: "YouTube",
      category: "Réseaux",
      description: "Vidéos et highlights.",
      url: (n, s) => `https://www.youtube.com/results?search_query=${encodeURIComponent(`${n} ${s}`)}`,
    },
    {
      key: "tiktok",
      name: "TikTok",
      category: "Réseaux",
      description: "Compte public sur TikTok.",
      url: (n) => `https://www.tiktok.com/search?q=${encodeURIComponent(n)}`,
    },
    {
      key: "linkedin",
      name: "LinkedIn",
      category: "Réseaux",
      description: "Profil professionnel.",
      url: (n) => `https://www.google.com/search?q=${encodeURIComponent(`site:linkedin.com/in "${n}"`)}`,
    },
    {
      key: "x",
      name: "X (Twitter)",
      category: "Réseaux",
      description: "Compte public sur X.",
      url: (n) => `https://x.com/search?q=${encodeURIComponent(n)}&f=user`,
    },
  ]

  return (
    <section className="mt-10 space-y-6 rounded-2xl border border-neutral-200 bg-neutral-50 p-6">
      <div className="space-y-1">
        <h2 className="text-xl font-bold">Présence sur le web</h2>
        <p className="text-sm text-neutral-600">
          Recherchez un joueur sur les plateformes publiques. Les résultats s&apos;ouvrent
          dans un nouvel onglet — rien n&apos;est enregistré ici.
        </p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor="athlete-web-search" className="sr-only">
          Nom du joueur
        </label>
        <input
          id="athlete-web-search"
          type="text"
          value={queryName}
          onChange={(e) => setQueryName(e.target.value)}
          placeholder="Nom du joueur (ex. SEMAR Jahny)"
          className="w-full rounded-xl border border-neutral-300 px-4 py-2.5 text-sm"
        />
        {name && (
          <a
            href={`https://www.google.com/search?q=${encodeURIComponent(`"${name}" ${sport}`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 rounded-xl bg-brand-700 px-5 py-2.5 text-center text-sm font-semibold text-white hover:bg-brand-600"
          >
            Chercher sur le web
          </a>
        )}
      </div>

      {!name ? (
        <p className="text-sm text-neutral-500">
          Saisissez un nom pour afficher les plateformes de recherche.
        </p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {platforms.map((p) => (
            <a
              key={p.key}
              href={p.url(name, sport)}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-xl border border-neutral-200 bg-white p-4 transition hover:border-brand-500"
            >
              <div className="space-y-1.5">
                <span className="text-[11px] font-medium uppercase tracking-wider text-neutral-500">
                  {p.category}
                </span>
                <h3 className="text-sm font-semibold group-hover:text-brand-700">
                  {p.name} ↗
                </h3>
                <p className="text-xs leading-relaxed text-neutral-600">{p.description}</p>
              </div>
              <p className="mt-3 truncate text-[11px] text-brand-700">
                Rechercher « {name} »
              </p>
            </a>
          ))}
        </div>
      )}
    </section>
  )
}
