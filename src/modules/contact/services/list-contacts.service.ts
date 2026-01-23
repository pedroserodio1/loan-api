import { db } from "../../../db/client";
import { contacts } from "../../../db/schema";
import { desc } from "drizzle-orm";

export async function listContactsService() {
  const result = await db.select().from(contacts).orderBy(desc(contacts.created_at));

  return result;
}
