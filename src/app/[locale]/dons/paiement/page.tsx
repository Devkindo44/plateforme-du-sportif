import { startDonation } from "@/actions/donations"
import DonationForm from "@/components/donation-form"
import { path } from "@/lib/i18n"
import { redirect } from "next/navigation"

export default function DonPaiementPage({
  params,
}: {
  params: { locale: string }
}) {
  const locale = params.locale

  async function goToMerci() {
    "use server"
    redirect(path(locale, "/dons/merci"))
  }

  return (
    <main className="mx-auto max-w-md px-6 py-20">
      <h1 className="font-display text-3xl font-black">
        {locale === "it"
          ? "Fai una donazione"
          : locale === "es"
          ? "Hacer una donación"
          : locale === "en"
          ? "Make a donation"
          : "Faire un don"}
      </h1>

      <DonationForm createIntent={startDonation} onSuccess={goToMerci} />
    </main>
  )
}
