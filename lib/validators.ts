import { z } from "zod";

export const UserSchema = z.object({
  id: z.string().uuid().optional(),
  email: z.string().email(),
  createdAt: z.date().optional(),
});

export const ProfileSchema = z.object({
  id: z.string().uuid().optional(),
  userId: z.string().uuid(),
  username: z.string().min(3).max(30).regex(/^[a-zA-Z0-9_]+$/, "Username can only contain letters, numbers, and underscores"),
  bio: z.string().max(160).optional(),
  theme: z.string().default("default"),
  createdAt: z.date().optional(),
});

const urlSchema = z.string().url().regex(/^https?:\/\//, "Only http and https protocols are allowed");

export const CreateLinkInputSchema = z.object({
  title: z.string().min(1).max(100),
  url: urlSchema,
  profileId: z.string().uuid(),
});

export const UpdateLinkInputSchema = z.object({
  title: z.string().min(1).max(100).optional(),
  url: urlSchema.optional(),
});

export const LinkSchema = z.object({
  id: z.string().uuid().optional(),
  profileId: z.string().uuid(),
  title: z.string().min(1).max(100),
  url: urlSchema,
  position: z.number().int().default(0),
  clicks: z.number().int().default(0),
  isActive: z.boolean().default(true),
  createdAt: z.date().optional(),
});

export const ClickSchema = z.object({
  id: z.string().uuid().optional(),
  linkId: z.string().uuid(),
  timestamp: z.date().optional(),
  country: z.string().optional(),
  device: z.string().optional(),
});

export type User = z.infer<typeof UserSchema>;
export type Profile = z.infer<typeof ProfileSchema>;
export type Link = z.infer<typeof LinkSchema>;
export type Click = z.infer<typeof ClickSchema>;
export type CreateLinkInput = z.infer<typeof CreateLinkInputSchema>;
export type UpdateLinkInput = z.infer<typeof UpdateLinkInputSchema>;
