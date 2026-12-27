// ============================================================
//  Envoi d'emails — journalise le lien si aucun service n'est configuré
// ============================================================

export async function sendVerificationEmail(
  to: string,
  link: string,
): Promise<void> {
  const key = process.env.RESEND_API_KEY

  if (!key) {
    // Mode développement : le lien apparaît dans le terminal
    console.log("\n=== EMAIL DE VÉRIFICATION ===")
    console.log("Destinataire :", to)
    console.log("Lien :", link)
    console.log("=============================\n")
    return
  }

  await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: process.env.EMAIL_FROM ?? "noreply@exemple.com",
      to,
      subject: "Confirmez votre adresse email",
      html: `<p>Bienvenue !</p><p><a href="${link}">Confirmer mon adresse</a></p>`,
    }),
  })
}
