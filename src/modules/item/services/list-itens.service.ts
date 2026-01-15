import { eq } from "drizzle-orm";
import { db } from "../../../db/client";
import { itens, category, loans } from "../../../db/schema";

export async function listItemService() {
  try {
    const item = await db
      .select()
      .from(itens)
      .leftJoin(loans, eq(itens.id, loans.item_id));

    return item;
  } catch (e: any) {
    console.error(e);
    throw e;
  }
}
