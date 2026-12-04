import { z } from 'zod/mini'
import { AtMarginNote } from '#lexicons/index.ts'
import { listAll } from './utils/lex-client'

export const MarginNoteCollection = z.object({
  id: z.string(),
  uri: z.string(),
  createdAt: z.date(),
  tags: z.array(z.string()),
  title: z.string(),
  source: z.url(),
  highlightQuote: z.nullable(z.string()),
  motivation: z.string(),
})

export async function getMarginAtNotes() {
  const records = await listAll('at.margin.note', AtMarginNote.mainSchema)
  return records.reduce<z.infer<typeof MarginNoteCollection>[]>(
    (acc, record) => {
      acc.push({
        id: record.rkey,
        uri: record.uri,
        createdAt: new Date(record.value.createdAt),
        tags: record.value.tags ?? [],
        title: record.value.target.title ?? '',
        source: record.value.target.source,
        highlightQuote: record.value.target.selector?.exact ?? null,
        motivation: record.value.motivation,
      })

      return acc
    },
    [],
  )
}
