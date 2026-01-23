import { z } from "zod";

export const updateContactSchema = z.object({
  name: z.string().optional(),
  note: z.string().optional(),
});

export type UpdateContactDTO = z.infer<typeof updateContactSchema>;
