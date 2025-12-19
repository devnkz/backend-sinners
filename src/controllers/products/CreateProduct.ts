import type { FastifyRequest, FastifyReply } from "fastify";
import { CreateProductService } from "../../services/products/CreateProduct.js";
import fs from "node:fs";
import { pipeline } from "node:stream/promises";

class CreateProductController {
  async handle(request: FastifyRequest, reply: FastifyReply) {
    const parts = request.parts();

    const images: string[] = [];
    let body: any = {};

    for await (const part of parts) {
      if (part.type === "file") {
        const path = `uploads/${part.filename}`;

        await pipeline(
          part.file,
          fs.createWriteStream(path)
        );

        images.push(path);
      }

      if (part.type === "field") {
        body[part.fieldname] = part.value;
      }
    }

    const service = new CreateProductService();

    const product = await service.execute({
      name: body.name,
      price: Number(body.price),
      images,
      stock: JSON.parse(body.stock),
    });

    return reply.code(201).send(product);
  }
}

export { CreateProductController };
