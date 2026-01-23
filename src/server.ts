import Fastify, { FastifyError } from "fastify";
import { itemRoutes } from "./modules/item/routes/item.route";
import { contactRoutes } from "./modules/contact/routes/contact.route";
import "dotenv/config";
import { AppError } from "./shared/AppError/AppError";
import {
  serializerCompiler,
  validatorCompiler,
  ZodTypeProvider,
} from "fastify-type-provider-zod";

const app = Fastify().withTypeProvider<ZodTypeProvider>();

app.setValidatorCompiler(validatorCompiler);
app.setSerializerCompiler(serializerCompiler);

app.register(itemRoutes, { prefix: "/item" });
app.register(contactRoutes, { prefix: "/contact" });

app.setErrorHandler((error, request, reply) => {
  if (error instanceof AppError) {
    console.log("entrou aqui");
    let message = error.message;
    try {
      message = JSON.parse(error.message);
    } catch {}

    return reply.status(error.statusCode).send({
      message,
      code: error.code,
    });
  }

  const fastifyError = error as FastifyError;

  if (fastifyError.code === "FST_ERR_VALIDATION") {
    return reply.status(400).send({
      message: fastifyError.validation, // Já é um objeto/array legível
      code: "VALIDATION-ERR",
    });
  }

  return reply.status(500).send({
    message: "Erro interno do servidor",
  });
});

app.get("/health", async () => {
  return { ok: true };
});

app.listen({ port: 3333 }).then(() => {
  console.log("🚀 Server on 3333");
});
