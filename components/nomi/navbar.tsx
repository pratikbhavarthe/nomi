import { UserButton } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export async function Navbar() {
  const { userId } = await auth();

  return (
    <nav className="fixed top-0 left-0 right-0 h-16 border-b bg-background/80 backdrop-blur-md z-50 px-4 md:px-8 flex items-center justify-between">
      <Link href="/dashboard" className="flex items-center gap-2">
        <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center font-bold text-primary-foreground text-sm">
          N
        </div>
        <span className="font-bold text-xl tracking-tight">nomi</span>
      </Link>

      <div className="flex items-center gap-4">
        {userId ? (
          <UserButton
            appearance={{
              elements: {
                avatarBox: "h-8 w-8 rounded-xl",
              },
            }}
          />
        ) : (
          <>
            <Link href="/sign-in">
              <Button variant="ghost" className="rounded-xl h-10">
                Sign in
              </Button>
            </Link>
            <Link href="/sign-up">
              <Button className="rounded-xl h-10 shadow-sm" variant="default">
                Sign up
              </Button>
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
