import { FastifyInstance } from "fastify";
import { createItemController } from "../controller/item.controller";

export async function itemRoutes(app: FastifyInstance) {
  app.post("/", createItemController);
}
