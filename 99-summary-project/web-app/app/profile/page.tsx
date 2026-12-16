import { Suspense } from "react";
import { redirect } from "next/navigation";
import LogoutButton from "@/components/logout-button";
import { aktuellerBenutzer } from "@/lib/session";

// Läuft auf dem Server: liest das Session-Cookie und den Benutzer aus der Datenbank.
async function Profil() {
  const benutzer = await aktuellerBenutzer();

  // Nicht angemeldet -> zurück zur Login-Seite
  if (!benutzer) {
    redirect("/");
  }

  return (
    <>
      <h1 className="text-2xl font-bold my-2">Willkommen, {benutzer.anzeigename}</h1>
      <p className="my-2">Angemeldet als: {benutzer.username}</p>
      <LogoutButton />
    </>
  );
}

export default function ProfilePage() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-white">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center  py-32 px-16 bg-white dark:bg-purple-900 sm:items-start">
        <Suspense fallback={<p>Lade Profil …</p>}>
          <Profil />
        </Suspense>
      </main>
    </div>
  );
}
