import { FastifyRequest, FastifyReply } from "fastify";
import { createItemService } from "../services/create-item.service";
import { category } from "../../../db/schema";
import { createItemDTO } from "../DTO/createItemDTO";
import { listItemService } from "../services/list-itens.service";

export async function createItemController(
  request: FastifyRequest,
  reply: FastifyReply
) {
  const body = request.body as createItemDTO;

  const item = await createItemService(body);

  reply.status(201).send(item);
}

export async function listItemController(
 request: FastifyRequest,
  reply: FastifyReply
) {

  const item = await listItemService();

  reply.status(200).send(item);
}