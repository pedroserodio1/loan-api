import { FastifyRequest, FastifyReply, RouteHandlerMethod } from "fastify";
import { createItemService } from "../services/create-item.service";
import { category } from "../../../db/schema";
import { listItemService } from "../services/list-itens.service";
import { showItemService } from "../services/show-item.service";
import { deleteItemService } from "../services/delete-item.service";
import { updateItemService } from "../services/update-item.service";
import { CreateItemDTO } from "../schemas/create-item.schema";
import { UpdateItemDTO } from "../schemas/update-item.schema";

interface Params {
  id: string
}

export const createItemController: RouteHandlerMethod = async (
  request: FastifyRequest,
  reply: FastifyReply
) => {
  const body = request.body as CreateItemDTO; // tipado pelo Zod
  const item = await createItemService(body);

  return reply.status(201).send(item);
};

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

export async function updateItemController(
  request: FastifyRequest<{ Params: Params }>,
  reply: FastifyReply
){

  const id = request.params.id

  const body = request.body as UpdateItemDTO;

  const item = await updateItemService(id, body)

  reply.status(200).send(item)
}