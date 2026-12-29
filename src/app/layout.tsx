import type { Metadata, Viewport } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: {
    default: "Athlète — Marque personnelle & communauté",
    template: "%s | Athlète",
  },
  description:
    "Suivez le parcours, accédez aux contenus exclusifs et soutenez l'athlète. FR / EN / ES / IT.",
  openGraph: {
    title: "Athlète — Marque personnelle & communauté",
    description: "Parcours, médias exclusifs et communauté de fans.",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#c0392b",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  )
}
