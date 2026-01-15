import { eq } from "drizzle-orm";
import { db } from "../../../db/client";
import { itens, category, loans } from "../../../db/schema";
import { AppError } from "../../../shared/AppError/AppError";

export async function deleteItemService(id: string) {
  try {

    const item = await db
      .select()
      .from(itens)
      .where(eq(itens.id, id));


    if(!item.length){
        throw new AppError("Item não encontrado", 404, "NOT-FOUND")
    }

    await db.delete(itens).where(eq(itens.id, id));
  } catch (e: any) {
    throw e;
  }
}
