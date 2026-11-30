"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { FieldError } from "@/components/ui/field-feedback";
import { useSessionUser } from "@/hooks/use-session-user";
import { AuthPanel } from "./auth-panel";

interface LoginCardProps {
  next: string;
  googleFailed: boolean;
}

export function LoginCard({ next, googleFailed }: LoginCardProps) {
  const router = useRouter();
  const user = useSessionUser();

  useEffect(() => {
    if (user) router.replace(next);
  }, [user, next, router]);

  return (
    <div className="mx-auto w-full max-w-md space-y-6 px-4 py-16">
      <h1 className="text-center text-2xl font-semibold tracking-tight">Log in or sign up</h1>
      {googleFailed && <FieldError>Google sign-in did not complete. Please try again.</FieldError>}
      <AuthPanel next={next} onSuccess={() => router.replace(next)} />
    </div>
  );
}
