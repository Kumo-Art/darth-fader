"use client";

import { useTheme } from "@/context/ThemeContext";
import ThemeToggle from "./ThemeToggle";

const SiteHeader = () => {

    const {theme} = useTheme();

  return (
    <header
         className={`flex items-center justify-between border-b ${theme === "light" ? "bg-zinc-100 border-zinc-200" : "bg-zinc-900 border-zinc-700"} px-8 py-4`}
    >
          <span className="text-lg font-bold">Darth Fader</span>
          <ThemeToggle />
    </header>
  )
}

export default SiteHeader