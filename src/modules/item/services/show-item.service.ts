import { eq } from "drizzle-orm";
import { db } from "../../../db/client";
import { itens, category, loans } from "../../../db/schema";
import { AppError } from "../../../shared/AppError/AppError";

export async function showItemService(id: string) {
  try {
    const item = await db
      .select()
      .from(itens)
      .leftJoin(loans, eq(itens.id, loans.item_id))
      .where(eq(itens.id, id));

    if (!item.length) {
      throw new AppError("Item não encontrado", 404, "NOT-FOUND");
    }

    return item;
  } catch (e: any) {
    throw e;
  }
}
