import { db } from "../../../db/client";
import { contacts } from "../../../db/schema";
import { CreateContactDTO } from "../schemas/create-contact.schema";

export async function createContactService(input: CreateContactDTO) {
  try {
    const [contact] = await db
      .insert(contacts)
      .values({
        name: input.name,
        note: input.note,
      })
      .returning();
      
    return contact;
  } catch (e: any) {
    throw e;
  }
}
