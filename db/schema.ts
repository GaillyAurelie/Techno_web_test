import { boolean, pgTable, text, uuid } from 'drizzle-orm/pg-core'

export const articlesTable = pgTable('articles',{
  id: uuid().defaultRandom().primaryKey(),
  title: text().notNull(),
  content: text().notNull(),
})