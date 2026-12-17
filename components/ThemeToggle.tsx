"use client";

import { useTheme } from "@/context/ThemeContext";
import { Button } from "./ui/button";

 

const ThemeToggle = () => {

     const {theme, toggleTheme} = useTheme();

  return (
   <Button 
         className={theme === "light" ? "bg-zinc-900 text-white" : "bg-zinc-100 text-zinc-900"}
         onClick={toggleTheme}


   >
    {theme === "light" ? "Dim the lights": "Bring them up"}

   </Button>
  
    
  )
}

export default ThemeToggle