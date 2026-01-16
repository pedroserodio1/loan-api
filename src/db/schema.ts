import { relations, sql } from "drizzle-orm";
import {
  integer,
  pgTable,
  serial,
  text,
  timestamp,
  uuid,
  boolean,
  pgEnum,
  date,
  uniqueIndex,
} from "drizzle-orm/pg-core";

export const category = pgEnum("category", [
  "GAME",
  "BOOK",
  "ELECTRONIC",
  "OTHER",
]);

export const itens = pgTable("itens", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull(),
  description: text("description"),
  category: category(),
  created_at: timestamp("created_at").defaultNow().notNull(),
  update_at: timestamp("update_at")
    .defaultNow()
    .notNull()
    .$onUpdate(() => new Date()),
  archived: boolean("archived").default(false).notNull(),
});

export const contacts = pgTable("contacts", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull(),
  note: text("note"),
  created_at: timestamp("created_at").defaultNow().notNull(),
  update_at: timestamp("update_at")
    .defaultNow()
    .notNull()
    .$onUpdate(() => new Date()),
});

export const loans = pgTable(
  "loans",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    item_id: uuid("item_id")
      .notNull()
      .references(() => itens.id),
    contact_id: uuid("contact_id")
      .notNull()
      .references(() => contacts.id),
    loaned_at: timestamp().notNull(),
    expected_return_at: timestamp().notNull(),
    returned_at: timestamp(),
    days_loaned: integer().notNull(),
    created_at: timestamp("created_at").defaultNow().notNull(),
    update_at: timestamp("update_at")
      .defaultNow()
      .notNull()
      .$onUpdate(() => new Date()),
  },
  (table) => ({
    uniqActiveLoanPerItem: uniqueIndex("uniq_active_loan_per_item")
      .on(table.item_id)
      .where(sql`${table.returned_at} IS NULL`),
  })
);

export const itensRelations = relations(itens, ({ many }) => ({
  loans: many(loans),
}));

export const contactsRelations = relations(contacts, ({ many }) => ({
  loans: many(loans),
}));

export const loansRelations = relations(loans, ({ one }) => ({
  item: one(itens, {
    fields: [loans.item_id],
    references: [itens.id],
  }),
  contact: one(contacts, {
    fields: [loans.contact_id],
    references: [contacts.id],
  }),
}));
