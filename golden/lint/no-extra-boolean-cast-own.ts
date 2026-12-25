// rules: no-extra-boolean-cast, no-constant-condition
declare function use(...args: Array<unknown>): number;
export function own(Boolean: (x: unknown) => boolean, a: number): void {
	if (Boolean(a)) use(1);
	if (Boolean(1)) use(1);
	use(Boolean(!!a), !Boolean(a));
	while (!!1) use(1);
	do { use(1); } while (!!1);
	if (!!1) use(1);
	use(!!1 ? 1 : 2);
	for (; !!1;) use(!!1 ? 1 : 2);
}
if (Boolean(1)) use(1);
if (Boolean(use(1))) use(1);
if (Boolean()) use(1);
if (Boolean?.(1)) use(1);
