import { query } from "@/lib/db";
import { type Link, type CreateLinkInput, type UpdateLinkInput } from "@/lib/validators";

export async function getLinksByProfileId(profileId: string): Promise<Link[]> {
  const rows = await query<Link>(
    "SELECT * FROM links WHERE profile_id = $1 ORDER BY position ASC",
    [profileId]
  );
  return rows;
}

export async function createLink(profileId: string, data: CreateLinkInput): Promise<Link> {
  // Get current max position to ensure new link goes at the end
  const maxPosRow = await query<{ max_pos: number }>(
    "SELECT COALESCE(MAX(position), -1) as max_pos FROM links WHERE profile_id = $1",
    [profileId]
  );
  const newPosition = maxPosRow[0].max_pos + 1;

  const rows = await query<Link>(
    `INSERT INTO links (profile_id, title, url, position)
     VALUES ($1, $2, $3, $4)
     RETURNING *`,
    [profileId, data.title, data.url, newPosition]
  );
  return rows[0];
}

export async function updateLink(linkId: string, data: UpdateLinkInput): Promise<Link> {
  const fields: string[] = [];
  const values: any[] = [];
  let index = 1;

  if (data.title !== undefined) {
    fields.push(`title = $${index++}`);
    values.push(data.title);
  }
  if (data.url !== undefined) {
    fields.push(`url = $${index++}`);
    values.push(data.url);
  }

  if (fields.length === 0) {
    const current = await query<Link>("SELECT * FROM links WHERE id = $1", [linkId]);
    return current[0];
  }

  values.push(linkId);
  const rows = await query<Link>(
    `UPDATE links SET ${fields.join(", ")} WHERE id = $${index} RETURNING *`,
    values
  );
  return rows[0];
}

export async function deleteLink(linkId: string): Promise<void> {
  await query("DELETE FROM links WHERE id = $1", [linkId]);
}

export async function toggleLinkActive(linkId: string, isActive: boolean): Promise<Link> {
  const rows = await query<Link>(
    "UPDATE links SET is_active = $1 WHERE id = $2 RETURNING *",
    [isActive, linkId]
  );
  return rows[0];
}

export async function updateLinkPositions(links: { id: string; position: number }[]): Promise<void> {
  // We'll perform each update in parallel. Use a transaction for better safety in production.
  await Promise.all(
    links.map((link) =>
      query("UPDATE links SET position = $1 WHERE id = $2", [link.position, link.id])
    )
  );
}
