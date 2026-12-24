// A generic call's type argument is inferred from the type its result is wanted as.
type Err<E> = { readonly ok: false; readonly error: E };
const err = <E>(reason: E): Err<E> => ({ ok: false, error: reason });

export function check(n: number): Err<"low" | "high"> {
	return err(n < 0 ? "low" : "high");
}
