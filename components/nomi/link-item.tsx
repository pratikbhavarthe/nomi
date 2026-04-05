"use client";

import { useState } from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical, Pencil, Trash2, Check, X, ExternalLink } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Link as LinkType } from "@/lib/validators";
import { cn } from "@/lib/utils";

interface LinkItemProps {
  link: LinkType;
  onUpdate: (id: string, data: Partial<LinkType>) => void;
  onDelete: (id: string) => void;
  onToggle: (id: string, isActive: boolean) => void;
}

export function LinkItem({ link, onUpdate, onDelete, onToggle }: LinkItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(link.title);
  const [editUrl, setEditUrl] = useState(link.url);
  const [isDeleting, setIsDeleting] = useState(false);

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: link.id! });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const handleUpdate = () => {
    if (editTitle.trim() === "" || editUrl.trim() === "") {
        handleCancel();
        return;
    }
    onUpdate(link.id!, { title: editTitle, url: editUrl });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditTitle(link.title);
    setEditUrl(link.url);
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleUpdate();
    if (e.key === "Escape") handleCancel();
  };

  return (
    <div ref={setNodeRef} style={style} className="touch-none">
      <Card className={cn(
        "rounded-2xl border shadow-sm transition-all bg-card mb-4 overflow-hidden",
        !link.isActive && "bg-muted/40 opacity-75"
      )}>
        <CardContent className="p-4 flex gap-3 items-center">
          {/* Drag Handle */}
          <div {...attributes} {...listeners} className="cursor-grab active:cursor-grabbing text-muted-foreground/30 hover:text-foreground">
            <GripVertical className="h-5 w-5" />
          </div>

          <div className="flex-1 min-w-0 pr-2">
            {isEditing ? (
              <div className="flex flex-col gap-2">
                <Input
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  onBlur={handleUpdate}
                  onKeyDown={handleKeyDown}
                  placeholder="Title"
                  className="h-8 text-sm rounded-lg"
                  autoFocus
                />
                <Input
                  value={editUrl}
                  onChange={(e) => setEditUrl(e.target.value)}
                  onBlur={handleUpdate}
                  onKeyDown={handleKeyDown}
                  placeholder="URL"
                  className="h-8 text-[0.8rem] font-mono rounded-lg"
                />
              </div>
            ) : (
              <div className="flex flex-col gap-0.5 cursor-pointer" onClick={() => setIsEditing(true)}>
                <span className="font-semibold text-sm truncate">{link.title}</span>
                <span className="text-[0.75rem] text-muted-foreground truncate font-mono">
                  {link.url.replace(/^https?:\/\//, "")}
                </span>
              </div>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
             {!isEditing && (
              <>
                {isDeleting ? (
                  <div className="flex items-center gap-2 bg-destructive/5 px-2 py-1 rounded-xl border border-destructive/20 animate-in fade-in zoom-in duration-200">
                    <span className="text-[0.7rem] font-medium text-destructive hidden sm:inline">Delete?</span>
                    <Button 
                      size="icon" 
                      variant="ghost" 
                      className="h-7 w-7 rounded-lg text-destructive hover:bg-destructive/10" 
                      onClick={() => onDelete(link.id!)}
                    >
                      <Check className="h-4 w-4" />
                    </Button>
                    <Button 
                      size="icon" 
                      variant="ghost" 
                      className="h-7 w-7 rounded-lg text-muted-foreground" 
                      onClick={() => setIsDeleting(false)}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                ) : (
                  <>
                    <div className="text-[0.7rem] font-mono text-muted-foreground/60 tabular-nums">
                      {link.clicks || 0}
                    </div>
                    
                    <Switch
                      checked={link.isActive}
                      onCheckedChange={(checked) => onToggle(link.id!, checked)}
                      className="scale-75"
                    />

                    <Button 
                      size="icon" 
                      variant="ghost" 
                      className="h-8 w-8 rounded-lg text-muted-foreground/40 hover:text-destructive hover:bg-destructive/5 transition-colors" 
                      onClick={() => setIsDeleting(true)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </>
                )}
              </>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
