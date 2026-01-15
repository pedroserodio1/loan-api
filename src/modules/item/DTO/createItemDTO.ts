import { category } from "../../../db/schema";

export type createItemDTO = {
  name: string;
  category: (typeof category.enumValues)[number];
  description: string;
};
