import type { FastifyRequest, FastifyReply } from "fastify";
import { ListProductsService } from "../../services/products/listProduct.js";

class ListProductsController {
  async handle(request: FastifyRequest, reply: FastifyReply) {
    const productList = new ListProductsService();
    const List = await productList.execute();

    return reply.code(200).send(List);
  }
}

export { ListProductsController };
