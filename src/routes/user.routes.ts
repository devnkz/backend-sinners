import type { FastifyInstance } from "fastify";
import { CreateUserController } from "../controllers/users/CreateUser.js";

export async function userRoutes(fastify: FastifyInstance) {
  const createUserController = new CreateUserController();

  fastify.post("/user", (request, reply) =>
    createUserController.handle(request, reply)
  );
}