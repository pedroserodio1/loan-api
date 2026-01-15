import Fastify from 'fastify';
import { itemRoutes } from './modules/item/routes/item.route';
import 'dotenv/config'

const app = Fastify();

app.register(itemRoutes, {prefix: '/item'})

app.get('/health', async () => {
  return { ok: true };
});

app.listen({ port: 3333 }).then(() => {
  console.log('🚀 Server on 3333');
});
