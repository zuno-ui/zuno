"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { Field, FieldLabel, FieldControl, FieldDescription, FieldError } from "@/components/ui/field"
import { Button } from "@/components/ui/button"

export function EmailForm() {
  const [submitted, setSubmitted] = useState("")
  const { register, handleSubmit, formState: { errors } } = useForm<{ email: string }>()
  return (
    <form noValidate className="mx-auto grid max-w-sm gap-4 p-6"
      onSubmit={handleSubmit(data => setSubmitted(data.email))}
      onChange={() => setSubmitted("")}>
      <Field name="email" invalid={!!errors.email}>
        <FieldLabel>Work email</FieldLabel>
        <FieldControl type="email" autoComplete="email" {...register("email", {
          required: "Enter your work email.",
          pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Enter a valid email address." },
        })} />
        <FieldDescription>This example validates your address locally.</FieldDescription>
        <FieldError match={!!errors.email}>{errors.email?.message}</FieldError>
      </Field>
      <Button type="submit">Check email</Button>
      <div role="status" className="wrap-anywhere text-sm">{submitted && "Valid address: " + submitted}</div>
    </form>
  )
}
