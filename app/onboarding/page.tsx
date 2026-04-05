"use client";

import { useActionState } from "react";
import { submitOnboarding } from "./actions";
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardFooter, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export default function OnboardingPage() {
  const [state, formAction, isPending] = useActionState(async (_: any, formData: FormData) => {
    try {
      await submitOnboarding(formData);
      return { error: null };
    } catch (err: any) {
      return { error: err.message };
    }
  }, { error: null });

  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <Card className="w-full max-w-[480px] rounded-2xl shadow-sm">
        <CardHeader>
          <CardTitle className="text-2xl font-bold tracking-tight">Welcome to Nomi</CardTitle>
          <CardDescription>
            Let's set up your profile to start tracking your presence.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form action={formAction} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="username">Username</Label>
              <div className="relative">
                <span className="absolute left-3 top-2.5 text-muted-foreground">nomi.me/</span>
                <Input
                  id="username"
                  name="username"
                  placeholder="yourname"
                  className="pl-20 rounded-xl"
                  required
                />
              </div>
              {state?.error?.includes("Username") && (
                <p className="text-sm text-destructive">{state.error}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="bio">Bio</Label>
              <Textarea
                id="bio"
                name="bio"
                placeholder="What are you building/creating?"
                className="rounded-xl min-h-[100px]"
                maxLength={160}
              />
            </div>

            <input type="hidden" name="theme" value="default" />

            <Button
              type="submit"
              className="w-full h-11 rounded-xl font-semibold"
              disabled={isPending}
            >
              {isPending ? "Creating profile..." : "Build my Nomi"}
            </Button>
            
            {state?.error && !state.error.includes("Username") && (
              <p className="text-sm text-destructive text-center">{state.error}</p>
            )}
          </form>
        </CardContent>
        <CardFooter className="justify-center">
          <p className="text-xs text-muted-foreground">
            You can change these later in your settings.
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
