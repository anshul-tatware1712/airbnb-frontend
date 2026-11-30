"use client";

import { useRouter } from "next/navigation";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ROUTES } from "@/constants/routes";
import { SITE_NAME } from "@/constants/site";
import { AuthPanel } from "./auth-panel";

export function AuthDialog() {
  const router = useRouter();

  return (
    <Dialog open onOpenChange={(open) => !open && router.back()}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Log in or sign up</DialogTitle>
          <DialogDescription>Welcome to {SITE_NAME}.</DialogDescription>
        </DialogHeader>
        <AuthPanel next={ROUTES.home} onSuccess={() => router.back()} />
      </DialogContent>
    </Dialog>
  );
}
