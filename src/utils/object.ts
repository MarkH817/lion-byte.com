export function pick<Item, Key extends keyof Item>(
  item: Item,
  keys: Key[],
): Pick<Item, Key> {
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion
  const result = {} as Pick<Item, Key>
  for (const key of keys) {
    result[key] = item[key]
  }
  return result
}
