import z from "zod";
import { categoryEnum } from "./category-enum.schema";

export const createItemSchema = z.object({
  name: z.string().min(1),
  category: categoryEnum,
  description: z.string().min(1),
}).strict();

export type CreateItemDTO = z.infer<typeof createItemSchema>;