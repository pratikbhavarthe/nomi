import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { updateLinkPositions } from "@/lib/db/links";

export async function PATCH(req: Request) {
  const { userId } = await auth();

  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { links } = await req.json(); // Array of { id, position }
    await updateLinkPositions(links);
    return NextResponse.json({ data: { success: true } });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}
