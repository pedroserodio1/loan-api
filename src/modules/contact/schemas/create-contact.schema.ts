import { z } from "zod";

export const createContactSchema = z.object({
  name: z.string().min(1, "Name is required"),
  note: z.string().optional(),
});

export type CreateContactDTO = z.infer<typeof createContactSchema>;
