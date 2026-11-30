"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { FieldGroup } from "@/components/ui/field";
import { FieldError } from "@/components/ui/field-feedback";
import { useAuthSubmit } from "@/hooks/use-auth-submit";
import { login } from "@/lib/auth/auth-api";
import { loginSchema } from "@/lib/validators/auth";
import type { LoginValues } from "@/lib/validators/auth";
import { FormTextField } from "./form-text-field";
import { SubmitButton } from "./submit-button";

interface LoginFormProps {
  onSuccess: () => void;
}

export function LoginForm({ onSuccess }: LoginFormProps) {
  const form = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });
  const auth = useAuthSubmit(login, onSuccess);

  return (
    <form onSubmit={form.handleSubmit((values) => auth.submit(values))} noValidate className="grid gap-4">
      <FieldGroup>
        <FormTextField control={form.control} name="email" label="Email" type="email" autoComplete="email" />
        <FormTextField
          control={form.control}
          name="password"
          label="Password"
          type="password"
          autoComplete="current-password"
        />
      </FieldGroup>
      <FieldError>{auth.error}</FieldError>
      <SubmitButton pending={auth.pending}>Log in</SubmitButton>
    </form>
  );
}
