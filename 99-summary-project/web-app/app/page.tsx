"use client";

import { useState } from "react";
import CustomTextInput from "@/components/custom-textinput";
import CustomBtn from "@/components/custom-btn";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  function handleLogin() {
    alert(`Username: ${username}\nPassword: ${password}`);
    console.log("Username:", username);
    console.log("Password:", password);
    router.push("/profile");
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

        <CustomBtn text="Login" onClick={handleLogin} />
      </main>
    </div>
  );
}
