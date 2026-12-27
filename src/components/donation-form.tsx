"use client"

import { useState } from "react"
import { loadStripe } from "@stripe/stripe-js"
import { Elements, PaymentElement, useStripe, useElements } from "@stripe/react-stripe-js"

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!)

type Created = { donationId: string; clientSecret: string }

function CheckoutForm({ onSuccess }: { onSuccess: () => void | Promise<void> }) {
  const stripe = useStripe()
  const elements = useElements()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    if (!stripe || !elements) return
    setBusy(true)
    setError(null)

    const { error: err, paymentIntent } = await stripe.confirmPayment({
      elements,
      redirect: "if_required",
    })

    if (err) {
      setError(err.message ?? "Le paiement a échoué.")
      setBusy(false)
      return
    }
    if (paymentIntent?.status === "succeeded") {
      await onSuccess()
    } else {
      setError("Paiement en attente de confirmation.")
      setBusy(false)
    }
  }

  return (
    <form onSubmit={submit} className="mt-6 space-y-4">
      <PaymentElement />
      {error && <p className="text-sm text-red-600">{error}</p>}
      <button
        type="submit"
        disabled={!stripe || busy}
        className="w-full rounded-lg bg-brand-700 px-6 py-3 font-semibold text-white hover:bg-brand-600 disabled:opacity-50"
      >
        {busy ? "Paiement en cours…" : "Payer"}
      </button>
    </form>
  )
}

export default function DonationForm({
  createIntent,
  onSuccess,
}: {
  createIntent: (input: {
    amountCents: number
    currency: string
    message?: string
    isAnonymous?: boolean
  }) => Promise<Created | { error: string }>
  onSuccess: () => void | Promise<void>
}) {
  const [amount, setAmount] = useState("10")
  const [message, setMessage] = useState("")
  const [anonymous, setAnonymous] = useState(false)
  const [created, setCreated] = useState<Created | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function start(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError(null)

    const cents = Math.round(Number(amount) * 100)
    if (!Number.isFinite(cents) || cents < 100) {
      setError("Le montant minimum est de 1 €.")
      setLoading(false)
      return
    }

    const res = await createIntent({
      amountCents: cents,
      currency: "eur",
      message: message || undefined,
      isAnonymous: anonymous,
    })

    if ("error" in res) {
      setError(res.error)
      setLoading(false)
      return
    }
    setCreated(res)
    setLoading(false)
  }

  if (created) {
    return (
      <Elements
        stripe={stripePromise}
        options={{ clientSecret: created.clientSecret, appearance: { theme: "stripe" } }}
      >
        <CheckoutForm onSuccess={onSuccess} />
      </Elements>
    )
  }

  return (
    <form onSubmit={start} className="mt-8 space-y-4">
      <label className="block">
        <span className="text-sm font-medium">Montant (€)</span>
        <input
          type="number"
          min="1"
          step="1"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2"
        />
      </label>

      <label className="block">
        <span className="text-sm font-medium">Message (optionnel)</span>
        <textarea
          rows={3}
          maxLength={500}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2"
        />
      </label>

      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" checked={anonymous} onChange={(e) => setAnonymous(e.target.checked)} />
        Rester anonyme
      </label>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-lg bg-brand-700 px-6 py-3 font-semibold text-white hover:bg-brand-600 disabled:opacity-50"
      >
        {loading ? "Préparation…" : "Continuer"}
      </button>
    </form>
  )
}
