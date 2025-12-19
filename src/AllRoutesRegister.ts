import type { FastifyInstance, FastifyRequest, FastifyReply } from "fastify";
import { userRoutes } from "./routes/user.routes.js";
import { productsRoutes } from "./routes/product.routes.js";

export async function AllRoutesRegister(fastify: FastifyInstance) {

  fastify.get("/", async (request: FastifyRequest, reply: FastifyReply) => {
    return { message: "seja bem-vindo" };
  });

  fastify.register(userRoutes);
  fastify.register(productsRoutes);
}
