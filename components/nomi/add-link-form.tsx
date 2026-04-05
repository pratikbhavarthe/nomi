"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CreateLinkInputSchema } from "@/lib/validators";
import { z } from "zod";

interface AddLinkFormProps {
  onAdd: (link: any) => void;
}

export function AddLinkForm({ onAdd }: AddLinkFormProps) {
  const [isAdding, setIsAdding] = useState(false);
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [errors, setErrors] = useState<{ title?: string; url?: string }>({});
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    setLoading(true);

    try {
      // Mock profileId for client-side validation
      CreateLinkInputSchema.parse({ title, url, profileId: "00000000-0000-0000-0000-000000000000" });

      const res = await fetch("/api/links", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, url }),
      });

      const result = await res.json();

      if (!res.ok) {
        throw new Error(result.error || "Failed to add link");
      }

      onAdd(result.data);
      setTitle("");
      setUrl("");
      setIsAdding(false);
    } catch (err: any) {
      if (err instanceof z.ZodError) {
        const formattedErrors: any = {};
        (err as z.ZodError).issues.forEach((e: any) => {
          if (e.path[0]) formattedErrors[e.path[0] as string] = e.message;
        });
        setErrors(formattedErrors);
      } else {
        setErrors({ title: err.message });
      }
    } finally {
      setLoading(false);
    }
  };

  if (!isAdding) {
    return (
      <Button
        onClick={() => setIsAdding(true)}
        className="w-full h-14 rounded-2xl border-dashed border-2 bg-transparent text-muted-foreground hover:bg-muted/50 hover:text-foreground transition-all flex items-center gap-2"
        variant="ghost"
      >
        <Plus className="h-5 w-5" />
        Add your first link
      </Button>
    );
  }

  return (
    <Card className="rounded-2xl border shadow-sm h-full overflow-hidden border-border bg-card">
      <CardContent className="p-4 pt-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <Input
              placeholder="Link Title (e.g. My Portfolio)"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="rounded-xl h-11"
              autoFocus
            />
            {errors.title && <p className="text-xs text-destructive px-1">{errors.title}</p>}
          </div>

          <div className="space-y-1">
            <Input
              placeholder="URL (https://...)"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="rounded-xl h-11"
            />
            {errors.url && <p className="text-xs text-destructive px-1">{errors.url}</p>}
          </div>

          <div className="flex gap-2">
            <Button
              type="button"
              variant="ghost"
              onClick={() => setIsAdding(false)}
              className="flex-1 rounded-xl h-11"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={loading}
              className="flex-1 rounded-xl h-11 shadow-sm font-semibold"
            >
              {loading ? "Adding..." : "Add Link"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
