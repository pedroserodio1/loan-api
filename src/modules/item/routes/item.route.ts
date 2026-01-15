import { FastifyInstance } from "fastify";
import { createItemController, listItemController } from "../controller/item.controller";

export async function itemRoutes(app: FastifyInstance) {
  app.post("/", createItemController);
  app.get("/", listItemController)
}
