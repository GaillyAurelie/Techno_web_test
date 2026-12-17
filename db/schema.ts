import { timestamp } from 'drizzle-orm/cockroach-core'
import { integer, pgTable, text, uuid } from 'drizzle-orm/pg-core'


export const annonceTable = pgTable('annonces',{
  id: uuid().defaultRandom().primaryKey(),
  title: text().notNull(),
  description: text().notNull(),
  price: integer().notNull(),
  date: timestamp({mode: "string"}).notNull(),
}) 