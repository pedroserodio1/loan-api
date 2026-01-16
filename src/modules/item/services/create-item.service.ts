import { db } from "../../../db/client";
import { itens, category } from "../../../db/schema";
import { CreateItemDTO } from "../schemas/create-item.schema";

export async function createItemService(input: CreateItemDTO) {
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
    throw e;
  }
}
