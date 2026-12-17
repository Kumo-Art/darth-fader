import * as React from "react";
import { cn } from "@/lib/utils";

function Button({ className, ...props }: React.ComponentProps<"button">) {
  return <button data-slot="button" className={cn("inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium", className)} {...props} />;
}

export { Button };
