import { db } from "../../db/index.js";
import {
  ProductTable,
  ProductImagesTable,
  ProductStockTable,
} from "../../db/schema.js";

type CreateProductDTO = {
  name: string,
  price: number,
  images: string[],
  stock: {
    size: string,
    quantity: number
  }[]
}
class CreateProductService {
  async execute({ name, price, images, stock }: CreateProductDTO) {
    const result = await db
      .insert(ProductTable)
      .values({
        name,
        price,
      })
      .returning();

    if (!result[0]) {
      throw new Error("Erro ao criar produto");
    }

    const product = result[0];

    // imagens
    if (images.length > 0) {
      await db.insert(ProductImagesTable).values(
        images.map((url, index) => ({
          productId: product.id,
          url,
          order: index,
        }))
      );
    }

    // estoque por tamanho
    await db.insert(ProductStockTable).values(
      stock.map((item) => ({
        productId: product.id,
        size: item.size,
        quantity: item.quantity,
      }))
    );

    return product;
  }
}


export { CreateProductService };
