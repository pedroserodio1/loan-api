import { FastifyInstance } from "fastify";
import {
  createItemController,
  deleteItemController,
  listItemController,
  showItemController,
  updateItemController,
} from "../controller/item.controller";
import { createItemSchema } from "../schemas/create-item.schema";
import { idParamSchema } from "../schemas/id-param.schema";
import { updateItemSchema } from "../schemas/update-item.schema";
import { ZodTypeProvider } from "fastify-type-provider-zod";

export async function itemRoutes(app: FastifyInstance) {
  app.post(
    "/",
    {
      schema: {
        body: createItemSchema,
      },
    },
    createItemController
  );

  app.get("/", listItemController);

  app.get(
    "/:id",
    {
      schema: {
        params: idParamSchema,
      },
    },
    showItemController
  );

  app.delete(
    "/:id",
    {
      schema: {
        params: idParamSchema,
      },
    },
    deleteItemController
  );

  app.patch(
    "/:id",
    {
      schema: {
        params: idParamSchema,
        body: updateItemSchema,
      },
    },
    updateItemController
  );
}
