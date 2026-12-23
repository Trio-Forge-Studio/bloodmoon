export type Ok<T> = { readonly ok: true; readonly value: T };
export type Err<E> = { readonly ok: false; readonly error: E };
export type Result<T, E = string> = Ok<T> | Err<E>;

export const ok = <T>(value: T): Ok<T> => ({ ok: true, value });
export const err = <E>(reason: E): Err<E> => ({ ok: false, error: reason });

export function mapResult<T, U, E>(result: Result<T, E>, map: (value: T) => U): Result<U, E> {
	return result.ok ? ok(map(result.value)) : result;
}

export function andThen<T, U, E>(result: Result<T, E>, step: (value: T) => Result<U, E>): Result<U, E> {
	return result.ok ? step(result.value) : result;
}

export function unwrapOr<T, E>(result: Result<T, E>, fallback: T): T {
	return result.ok ? result.value : fallback;
}

export function expectOk<T, E>(result: Result<T, E>, message: string): T {
	if (!result.ok) error(`${message}: ${tostring(result.error)}`);
	return result.value;
}

/** Runs `body`, turning a thrown error into an `Err`. */
export function attempt<T>(body: () => T): Result<T, string> {
	const [success, value] = pcall(body);
	return success ? ok(value as T) : err(tostring(value));
}

export function collect<T extends defined, E>(results: ReadonlyArray<Result<T, E>>): Result<T[], E> {
	const values = new Array<T>();
	for (const result of results) {
		if (!result.ok) return result;
		values.push(result.value);
	}
	return ok(values);
}
