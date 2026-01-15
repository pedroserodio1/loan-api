import Fastify from 'fastify';
import { itemRoutes } from './modules/item/routes/item.route';
import 'dotenv/config'
import { AppError } from './shared/AppError/AppError';

const app = Fastify();

app.register(itemRoutes, {prefix: '/item'})

app.setErrorHandler((error, request, reply) => {
  if (error instanceof AppError) {
    return reply.status(error.statusCode).send({
      message: error.message,
      code: error.code
    })
  }

  console.error(error)

  return reply.status(500).send({
    message: 'Erro interno do servidor'
  })
})


app.get('/health', async () => {
  return { ok: true };
});

app.listen({ port: 3333 }).then(() => {
  console.log('🚀 Server on 3333');
});
