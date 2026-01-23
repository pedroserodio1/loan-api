import { FastifyRequest, FastifyReply, RouteHandlerMethod } from "fastify";
import { createContactService } from "../services/create-contact.service";
import { listContactsService } from "../services/list-contacts.service";
import { showContactService } from "../services/show-contact.service";
import { updateContactService } from "../services/update-contact.service";
import { deleteContactService } from "../services/delete-contact.service";
import { CreateContactDTO } from "../schemas/create-contact.schema";
import { UpdateContactDTO } from "../schemas/update-contact.schema";

interface Params {
  id: string;
}

export const createContactController: RouteHandlerMethod = async (
  request: FastifyRequest,
  reply: FastifyReply
) => {
  const body = request.body as CreateContactDTO;
  const contact = await createContactService(body);

  return reply.status(201).send(contact);
};

export async function listContactsController(
  request: FastifyRequest,
  reply: FastifyReply
) {
  const contacts = await listContactsService();

  reply.status(200).send(contacts);
}

export async function showContactController(
  request: FastifyRequest<{ Params: Params }>,
  reply: FastifyReply
) {
  const id = request.params.id;

  const contact = await showContactService(id);

  reply.status(200).send(contact);
}

export async function updateContactController(
  request: FastifyRequest<{ Params: Params }>,
  reply: FastifyReply
) {
  const id = request.params.id;

  const body = request.body as UpdateContactDTO;

  const contact = await updateContactService(id, body);

  reply.status(200).send(contact);
}

export async function deleteContactController(
  request: FastifyRequest<{ Params: Params }>,
  reply: FastifyReply
) {
  const id = request.params.id;

  await deleteContactService(id);

  reply.status(204).send();
}
