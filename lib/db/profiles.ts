import { query } from "@/lib/db";
import { type Profile } from "@/models/profile";

export async function getUserProfile(userId: string): Promise<Profile | null> {
  const rows = await query<Profile>(
    "SELECT * FROM profiles WHERE user_id = $1",
    [userId]
  );
  return rows[0] || null;
}

export async function createProfile(data: {
  userId: string;
  username: string;
  bio?: string;
  theme?: string;
}): Promise<Profile> {
  const rows = await query<Profile>(
    `INSERT INTO profiles (user_id, username, bio, theme)
     VALUES ($1, $2, $3, $4)
     RETURNING *`,
    [data.userId, data.username, data.bio || null, data.theme || "default"]
  );
  return rows[0];
}

export async function checkUsernameAvailability(username: string): Promise<boolean> {
  const rows = await query<{ count: string }>(
    "SELECT COUNT(*) FROM profiles WHERE username = $1",
    [username]
  );
  return parseInt(rows[0].count) === 0;
}
