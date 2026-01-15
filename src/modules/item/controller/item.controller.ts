import { FastifyRequest, FastifyReply } from "fastify";
import { createItemService } from "../services/create-item.service";
import { category } from "../../../db/schema";
import { createItemDTO } from "../DTO/createItemDTO";
import { listItemService } from "../services/list-itens.service";
import { showItemService } from "../services/show-item.service";
import { deleteItemService } from "../services/delete-item.service";

interface Params {
  id: string
}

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

export async function showItemController(
  request: FastifyRequest<{ Params: Params }>,
  reply: FastifyReply
){

  const id = request.params.id

  const item = await showItemService(id)

  reply.status(200).send(item)
}

export async function deleteItemController(
  request: FastifyRequest<{ Params: Params }>,
  reply: FastifyReply
){

  const id = request.params.id

  const item = await deleteItemService(id)

  reply.status(200).send(item)
}