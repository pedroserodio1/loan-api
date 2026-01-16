import z from "zod";
import { categoryEnum } from "./category-enum.schema";

export const updateItemSchema = z.object({
  name: z.string().min(1).optional(),
  category: categoryEnum.optional(),
  description: z.string().min(1).optional(),
  archived: z.boolean().optional(),
}).strict();

export type UpdateItemDTO = z.infer<typeof updateItemSchema>;