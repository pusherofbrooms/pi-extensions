import { Type } from "typebox";

// Match Pi's extension loader: the standalone 1.10 SDK returns a plain
// JSON schema, which loses the literal union inside TypeBox objects.
export function StringEnum<T extends readonly string[]>(
  values: T,
  options?: { description?: string; default?: T[number] },
) {
  return Type.Unsafe<T[number]>({ type: "string", enum: values, ...options });
}
