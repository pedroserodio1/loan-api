import { FastifyInstance } from "fastify";
import {
  createItemController,
  deleteItemController,
  listItemController,
  showItemController,
} from "../controller/item.controller";

export async function itemRoutes(app: FastifyInstance) {
  app.post("/", createItemController);
  app.get("/", listItemController);
  app.get("/:id", showItemController);
  app.delete("/:id", deleteItemController);
}
