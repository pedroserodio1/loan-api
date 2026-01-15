import { db } from "../../../db/client";
import { itens, category } from "../../../db/schema";
import { createItemDTO } from "../DTO/createItemDTO";

export async function createItemService(input: createItemDTO) {
  try {
    const [item] = await db
      .insert(itens)
      .values({
        name: input.name,
        category: input.category,
        description: input.description,
      })
      .returning();
      
    return item;
  } catch (e: any) {
    console.error(e);
    throw e;
  }
}
