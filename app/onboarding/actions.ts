"use server";

import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { createProfile, checkUsernameAvailability } from "@/lib/db/profiles";
import { ProfileSchema } from "@/lib/validators";

export async function submitOnboarding(formData: FormData) {
  const { userId } = await auth();

  if (!userId) {
    throw new Error("Unauthorized");
  }

  const rawData = {
    userId,
    username: formData.get("username") as string,
    bio: formData.get("bio") as string,
    theme: formData.get("theme") as string || "default",
  };

  const validatedData = ProfileSchema.parse(rawData);

  const isAvailable = await checkUsernameAvailability(validatedData.username);
  if (!isAvailable) {
    throw new Error("Username is already taken");
  }

  await createProfile(validatedData);

  redirect("/dashboard");
}
