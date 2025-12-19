import type { FastifyInstance } from "fastify";
import { CreateProductController } from "../controllers/products/CreateProduct.js";
import { ListProductsController } from "../controllers/products/listProduct.js";

export async function productsRoutes(fastify: FastifyInstance) {
  const CreateProduct = new CreateProductController();
  const ListProduct = new ListProductsController();

  fastify.get("/product", (request, reply) =>
    ListProduct.handle(request, reply)
  );

  fastify.post("/product", (request, reply) =>
    CreateProduct.handle(request, reply)
  );
}