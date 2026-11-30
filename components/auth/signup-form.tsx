"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { FieldGroup } from "@/components/ui/field";
import { FieldError } from "@/components/ui/field-feedback";
import { useAuthSubmit } from "@/hooks/use-auth-submit";
import { signup } from "@/lib/auth/auth-api";
import { signupSchema } from "@/lib/validators/auth";
import type { SignupValues } from "@/lib/validators/auth";
import { FormTextField } from "./form-text-field";
import { SubmitButton } from "./submit-button";

interface SignupFormProps {
  onSuccess: () => void;
}

export function SignupForm({ onSuccess }: SignupFormProps) {
  const form = useForm<SignupValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: { name: "", email: "", password: "" },
  });
  const auth = useAuthSubmit(signup, onSuccess);

  return (
    <form onSubmit={form.handleSubmit((values) => auth.submit(values))} noValidate className="grid gap-4">
      <FieldGroup>
        <FormTextField control={form.control} name="name" label="Full name" autoComplete="name" />
        <FormTextField control={form.control} name="email" label="Email" type="email" autoComplete="email" />
        <FormTextField
          control={form.control}
          name="password"
          label="Password"
          type="password"
          autoComplete="new-password"
        />
      </FieldGroup>
      <FieldError>{auth.error}</FieldError>
      <SubmitButton pending={auth.pending}>Create account</SubmitButton>
    </form>
  );
}
