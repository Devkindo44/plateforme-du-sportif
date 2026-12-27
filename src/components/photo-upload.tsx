"use client"

import { useState } from "react"

export default function PhotoUpload() {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [url, setUrl] = useState<string | null>(null)

  async function send(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return

    setBusy(true)
    setError(null)

    const body = new FormData()
    body.append("file", file)

    const res = await fetch("/api/v1/upload", { method: "POST", body })
    const data = await res.json()

    if (!res.ok) {
      setError(data.error ?? "Envoi impossible.")
      setBusy(false)
      return
    }

    setUrl(data.url)
    setBusy(false)
  }

  return (
    <div className="mt-2 space-y-2">
      <input
        type="file"
        accept="image/jpeg,image/png,image/webp"
        onChange={send}
        disabled={busy}
        className="block text-sm"
      />
      <p className="text-xs text-neutral-500">jpeg, png ou webp — 2 Mo maximum.</p>

      {busy && <p className="text-sm text-neutral-600">Envoi en cours…</p>}
      {error && <p className="text-sm text-red-600">{error}</p>}

      {url && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={url} alt="Aperçu" className="h-24 w-24 rounded-full object-cover" />
      )}

      {/* Champ soumis avec le formulaire : c'est lui qui enregistre la photo */}
      <input type="hidden" name="photoUrl" value={url ?? ""} />

      {url && (
        <p className="text-xs text-neutral-600">
          Photo prête — cliquez « Enregistrer » pour la conserver.
        </p>
      )}
    </div>
  )
}
