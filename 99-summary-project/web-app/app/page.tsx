"use client";

import { useState } from "react";
import CustomTextInput from "@/components/custom-textinput";
import CustomBtn from "@/components/custom-btn";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [fehler, setFehler] = useState("");

  async function handleLogin() {
    setFehler("");

    // Die Prüfung passiert auf dem Server: app/api/login/route.ts
    const antwort = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });

    if (antwort.ok) {
      router.push("/profile");
      return;
    }

    const daten = await antwort.json().catch(() => ({}));
    setFehler(daten.fehler ?? "Login fehlgeschlagen");
  }

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-white">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center  py-32 px-16 bg-white dark:bg-purple-900 sm:items-start">
        <CustomTextInput
          placeholder="Username"
          value={username}
          onChangeText={setUsername}
        />
        <CustomTextInput
          placeholder="Password"
          value={password}
          secure
          onChangeText={setPassword}
        />

        {fehler && (
          <p role="alert" className="my-2 font-semibold text-red-600">
            {fehler}
          </p>
        )}

        <CustomBtn text="Login" onClick={handleLogin} />
      </main>
    </div>
  );
}
