"use client"

import { PasswordFieldPreview as PasswordField } from "@base-ui/react/password-field"
import { inputStyles } from "@/components/ui/input"
import { cn } from "@/lib/utils"

type PasswordInputProps = PasswordField.Input.Props &
  Pick<PasswordField.Root.Props, "disabled" | "revealed" | "defaultRevealed" | "onRevealedChange"> &
  { type?: string; toggleLabel?: string }

export function PasswordInput({
  id, disabled, revealed, defaultRevealed, onRevealedChange, type: _type,
  toggleLabel = "Show password", className, ...props
}: PasswordInputProps) {
  return (
    <PasswordField.Root {...{ id, disabled, revealed, defaultRevealed, onRevealedChange }}>
      <PasswordField.Group className="relative">
        <PasswordField.Input
          className={state => cn(inputStyles, "pe-11", typeof className === "function" ? className(state) : className)}
          {...props}
        />
        <PasswordField.Toggle
          aria-label={toggleLabel}
          className="absolute inset-y-0 end-0 flex w-11 items-center justify-center rounded-lg text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring disabled:opacity-50"
        >
          <PasswordField.ToggleIndicator match="on">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 3l18 18M10.6 10.6a2 2 0 002.8 2.8M9.4 5.1A9.5 9.5 0 0112 5c5 0 9 4 10 7a12 12 0 01-2.4 3.3M6.1 6.1A12 12 0 002 12c1 3 5 7 10 7a9.5 9.5 0 003.9-.8" /></svg>
          </PasswordField.ToggleIndicator>
          <PasswordField.ToggleIndicator match="off">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z" /><circle cx="12" cy="12" r="3" /></svg>
          </PasswordField.ToggleIndicator>
        </PasswordField.Toggle>
      </PasswordField.Group>
    </PasswordField.Root>
  )
}
