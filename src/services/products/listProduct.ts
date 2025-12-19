import { db } from "../../db/index.js";
import { ProductTable, ProductImagesTable, ProductStockTable } from "../../db/schema.js";
import { sql } from "drizzle-orm";

class ListProductsService {
    async execute() {
        const products = await db
            .select({
                id: ProductTable.id,
                name: ProductTable.name,
                price: ProductTable.price
            })
            .from(ProductTable);

        const productsWithRelations = await Promise.all(
            products.map(async (product) => {
                const images = await db
                    .select({
                        url: ProductImagesTable.url,
                        order: ProductImagesTable.order,
                    })
                    .from(ProductImagesTable)
                    .where(sql`${ProductImagesTable.productId} = ${product.id}`)
                    .orderBy(ProductImagesTable.order);

                const stock = await db
                    .select({
                        size: ProductStockTable.size,
                        quantity: ProductStockTable.quantity,
                    })
                    .from(ProductStockTable)
                    .where(sql`${ProductStockTable.productId} = ${product.id}`);

                return {
                    ...product,
                    images,
                    stock
                };
            })
        );

        return productsWithRelations;
    }
}

export { ListProductsService };
