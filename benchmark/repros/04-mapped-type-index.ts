// A type parameter indexes a mapped type over its own constraint.
type Transitions<S extends string, E extends string> = {
	readonly [From in S]?: { readonly [Event in E]?: S };
};

export function step<S extends string, E extends string>(transitions: Transitions<S, E>, state: S, event: E): S | undefined {
	return transitions[state]?.[event];
}
