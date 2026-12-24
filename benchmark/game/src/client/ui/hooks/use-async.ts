import { useEffect, useState } from "@rbxts/react";

export type AsyncState<T> =
	| { readonly status: "pending" }
	| { readonly status: "resolved"; readonly value: T }
	| { readonly status: "rejected"; readonly reason: unknown };

/**
 * Runs `start` when the component mounts and again when a dependency changes, and gives the
 * state of the promise it returns. A promise that is no longer wanted is cancelled.
 */
export function useAsync<T>(start: () => Promise<T>, dependencies: ReadonlyArray<unknown>): [AsyncState<T>, () => void] {
	const [state, setState] = useState<AsyncState<T>>({ status: "pending" });
	const [attempt, setAttempt] = useState(0);

	useEffect(() => {
		setState({ status: "pending" });
		const promise = start()
			.then((value) => setState({ status: "resolved", value }))
			.catch((reason) => setState({ status: "rejected", reason }));
		return () => promise.cancel();
	}, [...dependencies, attempt]);

	return [state, () => setAttempt((n) => n + 1)];
}
