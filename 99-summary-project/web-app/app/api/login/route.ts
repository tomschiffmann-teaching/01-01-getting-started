import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { Benutzer, Session } from "@/lib/models";
import { SESSION_COOKIE } from "@/lib/session";

// POST /api/login   Body: { "username": "max", "password": "geheim123" }
//   200 -> angemeldet, Cookie "session" ist gesetzt
//   400 -> Felder fehlen
//   401 -> Benutzername oder Passwort falsch
export async function POST(request: Request) {
  const daten = await request.json().catch(() => ({}));
  const username = typeof daten.username === "string" ? daten.username.trim() : "";
  const password = typeof daten.password === "string" ? daten.password : "";

  if (!username || !password) {
    return Response.json({ fehler: "Bitte Benutzername und Passwort eingeben" }, { status: 400 });
  }

  // Benutzer suchen und das eingegebene Passwort mit dem gespeicherten Hash vergleichen
  const benutzer = await Benutzer.findOne({ where: { username } });
  const passwortStimmt = benutzer ? await bcrypt.compare(password, benutzer.passwortHash) : false;

  if (!benutzer || !passwortStimmt) {
    // Absichtlich keine Unterscheidung, ob der Benutzer existiert
    return Response.json({ fehler: "Benutzername oder Passwort falsch" }, { status: 401 });
  }

  // Neue Session in der Datenbank anlegen, ihre ID kommt ins Cookie
  const session = await Session.create({ benutzerId: benutzer.id });

  (await cookies()).set(SESSION_COOKIE, session.id, {
    httpOnly: true, // JavaScript im Browser kommt nicht an das Cookie
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 8, // 8 Stunden
  });

  return Response.json({ username: benutzer.username, anzeigename: benutzer.anzeigename });
}
