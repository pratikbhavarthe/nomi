import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { getUserProfile } from "@/lib/db/profiles";
import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle,
  CardDescription 
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Settings } from "lucide-react";
import { getLinksByProfileId } from "@/lib/db/links";
import { LinkList } from "@/components/nomi/link-list";
import Link from "next/link";

export default async function DashboardPage() {
  const { userId } = await auth();

  if (!userId) {
    redirect("/sign-in");
  }

  const profile = await getUserProfile(userId);

  if (!profile) {
    redirect("/onboarding");
  }

  const links = await getLinksByProfileId(profile.id!);

  return (
    <div className="flex flex-col gap-8 p-4 md:p-8 max-w-[480px] mx-auto w-full">
      <header className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground italic">
          Everything starts here.
        </p>
      </header>

      <section className="space-y-4">
        <Card className="rounded-2xl border shadow-sm overflow-hidden border-border bg-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center justify-between">
              Your Profile
              <Link href={`/${profile.username}`}>
                <Button variant="ghost" size="icon">
                   <ExternalLink className="size-4" />
                </Button>
              </Link>
            </CardTitle>
            <CardDescription className="font-mono text-sm">
              nomi.me/{profile.username}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm">
              {profile.bio || "No bio yet. Tell the world who you are."}
            </p>
            
            <div className="flex gap-2">
              <Link href="/dashboard/settings" className="flex-1">
                <Button className="w-full h-10 rounded-xl shadow-sm" variant="outline">
                  <Settings className="size-4 mr-2" />
                  Settings
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        <div className="pt-4 flex flex-col gap-4">
          <h2 className="text-lg font-semibold px-1">Links</h2>
          <LinkList initialLinks={links} />
        </div>
      </section>

      <section className="pt-8">
        <h2 className="text-lg font-semibold px-1 pb-4">Performance</h2>
        <Card className="rounded-2xl border border-dashed flex flex-col items-center justify-center p-8 bg-muted/20">
          <p className="text-sm text-muted-foreground text-center">
            Click data will appear here once you add some links and shared your page.
          </p>
        </Card>
      </section>
    </div>
  );
}
