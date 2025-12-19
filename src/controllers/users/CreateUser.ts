import type { FastifyRequest, FastifyReply } from "fastify";
import { CreateUserService } from "../../services/users/CreateUser.js";

type CreateUserDTO = {
  name: string;
  email: string;
  password: string;
};

class CreateUserController {
  async handle(request: FastifyRequest, reply: FastifyReply) {
    const userService = new CreateUserService();
    const {name, email, password} = request.body as CreateUserDTO

    const user = await userService.execute({
      name,
      email,
      password
    });
    return reply.code(201).send(user);
  }
}

export { CreateUserController };
