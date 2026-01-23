import { db } from "../../../db/client";
import { contacts } from "../../../db/schema";
import { eq } from "drizzle-orm";
import { AppError } from "../../../shared/AppError/AppError";
import { UpdateContactDTO } from "../schemas/update-contact.schema";

export async function updateContactService(id: string, input: UpdateContactDTO) {
  const check = await db.select().from(contacts).where(eq(contacts.id, id));

  if (check.length === 0) {
    throw new AppError("Contact not found", 404);
  }

  const [updatedContact] = await db
    .update(contacts)
    .set({
      ...input,
      update_at: new Date(),
    })
    .where(eq(contacts.id, id))
    .returning();

  return updatedContact;
}
