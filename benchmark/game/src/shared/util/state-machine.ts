import Signal from "@rbxts/goodsignal";

export type Transitions<S extends string, E extends string> = {
	readonly [From in S]?: { readonly [Event in E]?: S };
};

export interface StateHooks<S extends string> {
	enter?: (state: S, from: S | undefined) => void;
	exit?: (state: S, to: S) => void;
}

/** A finite state machine whose states and events are string literals. */
export class StateMachine<S extends string, E extends string> {
	readonly changed = new Signal<(state: S, previous: S) => void>();
	private current: S;
	private readonly hooks = new Map<S, StateHooks<S>>();
	private history: S[] = [];

	constructor(
		initial: S,
		private readonly transitions: Transitions<S, E>,
	) {
		this.current = initial;
	}

	state(): S {
		return this.current;
	}

	is(...states: S[]): boolean {
		return states.includes(this.current);
	}

	on(state: S, hooks: StateHooks<S>): this {
		this.hooks.set(state, hooks);
		return this;
	}

	can(event: E): boolean {
		return this.transitions[this.current]?.[event] !== undefined;
	}

	send(event: E): boolean {
		const target = this.transitions[this.current]?.[event];
		if (target === undefined) return false;
		const previous = this.current;
		this.hooks.get(previous)?.exit?.(previous, target);
		this.current = target;
		this.history.push(previous);
		if (this.history.size() > 16) this.history.shift();
		this.hooks.get(target)?.enter?.(target, previous);
		this.changed.Fire(target, previous);
		return true;
	}

	recent(): ReadonlyArray<S> {
		return this.history;
	}

	destroy() {
		this.changed.DisconnectAll();
		this.hooks.clear();
	}
}
