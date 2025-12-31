export type Result<T, E> =
  | { kind: "ok"; data: T }
  | { kind: "error"; error: E };