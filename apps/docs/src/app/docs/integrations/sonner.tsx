"use client"

import { toast, Toaster } from "sonner"
import { Button } from "@/components/ui/button"

export function Notifications() {
  return (
    <div className="flex justify-center p-8">
      <Toaster closeButton position="bottom-right" toastOptions={{
        style: {
          background: "var(--popover)",
          color: "var(--popover-foreground)",
          borderColor: "var(--border)",
          borderRadius: "var(--radius)",
          fontFamily: "inherit",
        },
      }} />
      <Button onClick={() => toast.success("Changes saved")}>Show notification</Button>
    </div>
  )
}
