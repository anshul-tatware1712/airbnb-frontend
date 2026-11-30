"use client";

import Link from "next/link";
import { FieldSeparator } from "@/components/ui/field-feedback";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ROUTES } from "@/constants/routes";
import { GoogleButton } from "./google-button";
import { LoginForm } from "./login-form";
import { SignupForm } from "./signup-form";

interface AuthPanelProps {
  next: string;
  onSuccess: () => void;
}

export function AuthPanel({ next, onSuccess }: AuthPanelProps) {
  return (
    <div className="grid gap-5">
      <Tabs defaultValue="login">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="login">Log in</TabsTrigger>
          <TabsTrigger value="signup">Sign up</TabsTrigger>
        </TabsList>
        <TabsContent value="login" className="pt-4">
          <LoginForm onSuccess={onSuccess} />
        </TabsContent>
        <TabsContent value="signup" className="pt-4">
          <SignupForm onSuccess={onSuccess} />
        </TabsContent>
      </Tabs>
      <FieldSeparator>or</FieldSeparator>
      <GoogleButton next={next} />
      <p className="text-center text-xs text-muted-foreground">
        By continuing you agree to our{" "}
        <Link href={ROUTES.terms} className="underline">
          Terms
        </Link>{" "}
        and{" "}
        <Link href={ROUTES.privacy} className="underline">
          Privacy policy
        </Link>
        .
      </p>
    </div>
  );
}
