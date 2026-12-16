"use client";

import { useRouter } from "next/navigation";
import CustomBtn from "@/components/custom-btn";

function LogoutButton() {
  const router = useRouter();

  async function handleLogout() {
    // Session in der Datenbank löschen und Cookie entfernen: app/api/logout/route.ts
    await fetch("/api/logout", { method: "POST" });
    router.replace("/");
  }

  return (
    <CustomBtn
      className="bg-red-500 hover:bg-red-700"
      text="Logout"
      onClick={handleLogout}
    />
  );
}

export default LogoutButton;
