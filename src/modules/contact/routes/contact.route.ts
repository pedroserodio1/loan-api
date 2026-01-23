import { FastifyInstance } from "fastify";
import {
  createContactController,
  deleteContactController,
  listContactsController,
  showContactController,
  updateContactController,
} from "../controller/contact.controller";
import { createContactSchema } from "../schemas/create-contact.schema";
import { updateContactSchema } from "../schemas/update-contact.schema";
import { idParamSchema } from "../schemas/id-param.schema";

export async function contactRoutes(app: FastifyInstance) {
  app.post(
    "/",
    {
      schema: {
        body: createContactSchema,
      },
    },
    createContactController
  );

  app.get("/", listContactsController);

  app.get(
    "/:id",
    {
      schema: {
        params: idParamSchema,
      },
    },
    showContactController
  );

  app.patch(
    "/:id",
    {
      schema: {
        params: idParamSchema,
        body: updateContactSchema,
      },
    },
    updateContactController
  );

  app.delete(
    "/:id",
    {
      schema: {
        params: idParamSchema,
      },
    },
    deleteContactController
  );
}
