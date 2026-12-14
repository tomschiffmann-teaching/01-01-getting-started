"use client";

import CustomBtn from "@/components/custom-btn";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();
  function handleLogout() {
    alert("Logging out...");
    router.replace("/");
  }

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-white">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center  py-32 px-16 bg-white dark:bg-purple-900 sm:items-start">
        <CustomBtn
          className="bg-red-500 hover:bg-red-700"
          text="Logout"
          onClick={handleLogout}
        />
      </main>
    </div>
  );
}
