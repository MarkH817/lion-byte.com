// oxlint-disable-next-line unicorn/require-module-specifiers
import type {} from '@atcute/atproto'
import { Client, simpleFetchHandler } from '@atcute/client'
import {
  parseResourceUri,
  type ActorIdentifier,
  type Nsid,
} from '@atcute/lexicons'
import type { Records } from '@atcute/lexicons/ambient'
import { safeParse, type BaseSchema } from '@atcute/lexicons/validations'
import AT from '#data/at.json' with { type: 'json' }
// oxlint-disable-next-line unicorn/require-module-specifiers
import type {} from '#lexicons/index.ts'

const LIMIT = 100

const client = new Client({
  handler: simpleFetchHandler({ service: AT.pdsUrl }),
})

export async function listAll<
  Collection extends keyof Records,
  NS extends BaseSchema,
>(collection: Collection, ns: NS) {
  const list = []

  let cursor: string | undefined

  do {
    const result = await client.get('com.atproto.repo.listRecords', {
      params: {
        repo: AT.did as ActorIdentifier,
        collection: collection as Nsid,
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
  } while (cursor)

  return list
}
