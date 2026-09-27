//Define schema here 
import { pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

//Users Schema
export const users = pgTable("users",{
    id: text("id").primaryKey(), //use clerk id as a user id
    email: text("email").notNull().unique(),
    name: text("name"),
    imageUrl: text("image_url"),
    createdAt: timestamp("created_at", { mode: "date" }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { mode: "date" }).notNull().defaultNow().$onUpdate(() => new Date()),
});

//Products Schema
export const products = pgTable("products",{
    id: uuid("id").defaultRandom().primaryKey(),
    title: text("title").notNull(),
    description: text("description").notNull(),
    imageUrl: text("image_url").notNull(),
    userId: text("user_id")
        .notNull()
        .references(() => users.id, { onDelete: "cascade"}),
    createdAt: timestamp("created_at", { mode: "date" }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { mode: "date" }).notNull().defaultNow().$onUpdate(() => new Date()),
});

//Comment Schema
export const comments = pgTable("comments",{
  id: uuid("id").defaultRandom().primaryKey(),
  content: text("content").notNull(),
  userId: text("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade"}),
  productId: uuid("product_id")
    .notNull()
    .references(() => products.id, { onDelete: "cascade"}),
    createdAt: timestamp("created_at", { mode: "date" }).notNull().defaultNow(),
});

//========= Relations ============

//Users Relations: A user can have many products & many comments
//'many()' means one user can have multiple related records

export const userRelations = relations(users, ({ many }) => ({
    products: many(products),
    comments: many(comments),
}));

//Products Relations: A product belongs to one user & can have many comments
//'one()' means a single related record, `many()` means multiple related records

export const productRelations = relations(products, ({ one,many }) => ({
    comments: many(comments),
    // `fields` = the foreign key column in THIS table (product.userid)
    // `references` = the primary key column in the RELATED table (users.id)
    user: one(users, { fields: [products.userId], references: [users.id]}),
}));


//Comments Relations: A comment belongs to one user and one product

export const commentRelations = relations(comments, ({ one }) => ({
    user: one(users, { fields: [comments.userId], references: [users.id]}),
    product: one(products, { fields: [comments.productId], references: [products.id]}),
}));

// Type inference for Users
export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;

// Type inference for Products
export type Product = typeof products.$inferSelect;
export type NewProduct = typeof products.$inferInsert;

// Type inference for Comments
export type Comment = typeof comments.$inferSelect;
export type NewComment = typeof comments.$inferInsert;