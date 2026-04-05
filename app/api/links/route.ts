import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { getUserProfile } from "@/lib/db/profiles";
import { getLinksByProfileId, createLink } from "@/lib/db/links";
import { CreateLinkInputSchema } from "@/lib/validators";

export async function GET() {
  const { userId } = await auth();

  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const profile = await getUserProfile(userId);
  if (!profile) {
    return NextResponse.json({ error: "Profile not found" }, { status: 404 });
  }

  try {
    const links = await getLinksByProfileId(profile.id!);
    return NextResponse.json({ data: links });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  const { userId } = await auth();

  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const profile = await getUserProfile(userId);
  if (!profile) {
    return NextResponse.json({ error: "Profile not found" }, { status: 404 });
  }

  try {
    const body = await req.json();
    const validatedData = CreateLinkInputSchema.parse({ ...body, profileId: profile.id });

    // Check max links limit (20)
    const existingLinks = await getLinksByProfileId(profile.id!);
    if (existingLinks.length >= 20) {
      return NextResponse.json(
        { error: "Maximum of 20 links allowed per profile" },
        { status: 400 }
      );
    }

    const newLink = await createLink(profile.id!, validatedData);
    return NextResponse.json({ data: newLink }, { status: 201 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}
