import { z } from "zod";
import { category } from "../../../db/schema";

export const categoryEnum = z.enum(category.enumValues);