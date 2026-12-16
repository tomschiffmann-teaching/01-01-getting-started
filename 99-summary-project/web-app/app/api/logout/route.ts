import { cookies } from "next/headers";
import { Session } from "@/lib/models";
import { SESSION_COOKIE, istSessionId } from "@/lib/session";

// POST /api/logout -> Session in der Datenbank löschen und Cookie entfernen
export async function POST() {
  const cookieStore = await cookies();
  const sessionId = cookieStore.get(SESSION_COOKIE)?.value;

  if (istSessionId(sessionId)) {
    await Session.destroy({ where: { id: sessionId } });
  }
  cookieStore.delete(SESSION_COOKIE);

  return new Response(null, { status: 204 });
}
