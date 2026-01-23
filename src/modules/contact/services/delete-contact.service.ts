import { db } from "../../../db/client";
import { contacts } from "../../../db/schema";
import { eq } from "drizzle-orm";
import { AppError } from "../../../shared/AppError/AppError";

export async function deleteContactService(id: string) {
  const check = await db.select().from(contacts).where(eq(contacts.id, id));

  if (check.length === 0) {
    throw new AppError("Contact not found", 404);
  }

  await db.delete(contacts).where(eq(contacts.id, id));

  return;
}
