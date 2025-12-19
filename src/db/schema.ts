import { integer, pgTable, varchar, real, jsonb } from "drizzle-orm/pg-core";

export const usersTable = pgTable("users", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  name: varchar("name", { length: 255 }).notNull(),
  email: varchar("email", { length: 255 }).notNull().unique(),
  password: varchar("password", { length: 255 }).notNull(),
});

export const addressesTable = pgTable("addresses", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),

  fkUserId: integer("fk_UserId").references(() => usersTable.id).notNull(),

  street: varchar("street", { length: 255 }).notNull(),
  neighborhood: varchar("neighborhood", { length: 255 }).notNull(),
  number: integer("number").notNull(),
});

export const cartTable = pgTable("carts", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  fkUserId: integer("fk_UserId").references(() => usersTable.id).notNull()
})

export const ProductTable = pgTable("products", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  name: varchar("name", { length: 255 }).notNull(),
  price: real("price").notNull(),
})

export const ProductImagesTable = pgTable("product_images", {
  id: integer("id")
    .primaryKey()
    .generatedAlwaysAsIdentity(),

  productId: integer("product_id")
    .references(() => ProductTable.id)
    .notNull(),

  url: varchar("url", { length: 500 }).notNull(),

  order: integer("order").default(0),
});

export const ProductStockTable = pgTable("product_stock", {
  id: integer("id")
    .primaryKey()
    .generatedAlwaysAsIdentity(),

  productId: integer("product_id")
    .references(() => ProductTable.id)
    .notNull(),

  size: varchar("size", { length: 5 }).notNull(), // P, M, G, GG

  quantity: integer("quantity").notNull(),
});


