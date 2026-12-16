import { io } from "next/cache";
import { cookies } from "next/headers";
import { Benutzer, Session } from "@/lib/models";

export const SESSION_COOKIE = "session";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// Prüft, ob ein Cookie-Wert überhaupt wie eine Session-ID aussieht
export function istSessionId(wert: string | undefined): wert is string {
  return !!wert && UUID.test(wert);
}

// Liest das Session-Cookie und sucht den passenden Benutzer in der Datenbank.
// Gibt null zurück, wenn niemand angemeldet ist.
export async function aktuellerBenutzer(): Promise<{ username: string; anzeigename: string } | null> {
  const sessionId = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!istSessionId(sessionId)) {
    return null;
  }

  // Sagt Next.js: Ab hier wird bei JEDER Anfrage frisch aus der Datenbank gelesen
  // (nichts davon darf beim Vorab-Rendern in die statische Seite wandern).
  await io();

  const session = await Session.findByPk(sessionId, {
    include: { model: Benutzer, as: "benutzer" },
  });
  if (!session?.benutzer) {
    return null;
  }

  return { username: session.benutzer.username, anzeigename: session.benutzer.anzeigename };
}
