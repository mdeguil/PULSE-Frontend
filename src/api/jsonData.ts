export function readJson<T>(data: unknown): Promise<T> {
  return Promise.resolve(structuredClone(data) as T)
}
