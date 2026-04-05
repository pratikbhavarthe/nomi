"use client";

import { useState } from "react";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { LinkItem } from "./link-item";
import { AddLinkForm } from "./add-link-form";
import { Link as LinkType } from "@/lib/validators";

interface LinkListProps {
  initialLinks: LinkType[];
}

export function LinkList({ initialLinks }: LinkListProps) {
  const [links, setLinks] = useState<LinkType[]>(initialLinks);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      setLinks((items) => {
        const oldIndex = items.findIndex((i) => i.id === active.id);
        const newIndex = items.findIndex((i) => i.id === over.id);
        const newArray = arrayMove(items, oldIndex, newIndex);

        // Background sync to DB
        fetch("/api/links/reorder", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            links: newArray.map((link, index) => ({
              id: link.id,
              position: index,
            })),
          }),
        });

        return newArray;
      });
    }
  };

  const handleUpdate = async (id: string, data: Partial<LinkType>) => {
    setLinks((prev) => prev.map((l) => (l.id === id ? { ...l, ...data } : l)));

    await fetch(`/api/links/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
  };

  const handleToggle = async (id: string, isActive: boolean) => {
    setLinks((prev) => prev.map((l) => (l.id === id ? { ...l, isActive } : l)));

    await fetch(`/api/links/${id}/toggle`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isActive }),
    });
  };

  const handleDelete = async (id: string) => {
    setLinks((prev) => prev.filter((l) => l.id !== id));

    await fetch(`/api/links/${id}`, {
      method: "DELETE",
    });
  };

  const handleAdd = (newLink: LinkType) => {
    setLinks((prev) => [...prev, newLink]);
  };

  return (
    <div className="flex flex-col gap-6 w-full pb-20">
      <AddLinkForm onAdd={handleAdd} />

      {links.length === 0 ? (
        <div className="flex flex-col items-center justify-center p-12 border-2 border-dashed rounded-3xl bg-muted/20">
          <p className="text-sm text-muted-foreground text-center">
            You don't have any links yet. <br />
            Add your first one to show up on your Nomi.
          </p>
        </div>
      ) : (
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <SortableContext items={links.map((l) => l.id!)} strategy={verticalListSortingStrategy}>
            <div className="flex flex-col">
              {links.map((link) => (
                <LinkItem
                  key={link.id}
                  link={link}
                  onUpdate={handleUpdate}
                  onDelete={handleDelete}
                  onToggle={handleToggle}
                />
              ))}
            </div>
          </SortableContext>
        </DndContext>
      )}
    </div>
  );
}
