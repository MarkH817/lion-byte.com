// oxlint-disable-next-line unicorn/require-module-specifiers
import type {} from '@atcute/atproto'
import { Client, simpleFetchHandler } from '@atcute/client'
import { parseResourceUri } from '@atcute/lexicons'
import type { Records } from '@atcute/lexicons/ambient'
import type { AtprotoDid } from '@atcute/lexicons/syntax'
import { safeParse, type BaseSchema } from '@atcute/lexicons/validations'
import AT from '#data/at.json' with { type: 'json' }
// oxlint-disable-next-line unicorn/require-module-specifiers
import type {} from '#lexicons/index.ts'

const LIMIT = 100

const client = new Client({
  handler: simpleFetchHandler({ service: AT.pdsUrl }),
})

export async function listAll<NS extends BaseSchema>(
  collection: keyof Records,
  ns: NS,
) {
  const list = []

  let cursor: string | undefined

  do {
    // oxlint-disable-next-line no-await-in-loop
    const result = await client.get('com.atproto.repo.listRecords', {
      params: {
        // oxlint-disable-next-line typescript/no-unsafe-type-assertion
        repo: AT.did as AtprotoDid,
        collection,
        limit: LIMIT,
        cursor,
      },
    })
    if (!result.ok) {
      throw new Error(`listRecords ${collection}: ${result.status}`)
    }
    for (const rec of result.data.records) {
      const p = safeParse(ns, rec.value)
      if (p.ok) {
        const { rkey } = parseResourceUri(rec.uri)
        list.push({
          uri: rec.uri,
          rkey: rkey!,
          cid: rec.cid,
          value: p.value,
        })
      }
    }
    cursor = result.data.cursor
  } while (typeof cursor === 'string')

  return list
}
