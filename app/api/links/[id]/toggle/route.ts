import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { toggleLinkActive } from "@/lib/db/links";

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { userId } = await auth();
  const { id } = await params;

  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { isActive } = await req.json();
    const updatedLink = await toggleLinkActive(id, isActive);
    return NextResponse.json({ data: updatedLink });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}
