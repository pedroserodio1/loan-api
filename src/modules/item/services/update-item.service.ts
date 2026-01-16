import { eq } from "drizzle-orm";
import { db } from "../../../db/client";
import { itens } from "../../../db/schema";
import { AppError } from "../../../shared/AppError/AppError";
import { UpdateItemDTO } from "../schemas/update-item.schema";

export async function updateItemService(id: string, input: UpdateItemDTO) {
  try {
    const item = await db.select().from(itens).where(eq(itens.id, id));

    if (!item.length) {
      throw new AppError("Item não encontrado", 404, "NOT-FOUND");
    }

    const data = {
      name: input.name ?? undefined,
      description: input.description ?? undefined,
      category: input.category ?? undefined,
      archived: input.archived ?? undefined,
    };

    const updateData = Object.fromEntries(
      Object.entries(data).filter(([_, v]) => v !== undefined)
    );

    if (Object.keys(updateData).length === 0) {
      throw new AppError("Nada para atualizar", 400, "NO-VALUES-UPDATE");
    }

    const update = await db.update(itens).set(updateData).where(eq(itens.id, id)).returning();

    return update;
  } catch (e: any) {
    throw e;
  }
}
