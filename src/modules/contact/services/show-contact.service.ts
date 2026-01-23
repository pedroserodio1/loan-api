import { db } from "../../../db/client";
import { contacts } from "../../../db/schema";
import { eq } from "drizzle-orm";
import { AppError } from "../../../shared/AppError/AppError";

export async function showContactService(id: string) {
  const result = await db.select().from(contacts).where(eq(contacts.id, id));

  if (result.length === 0) {
    throw new AppError("Contact not found", 404);
  }

  return result[0];
}
