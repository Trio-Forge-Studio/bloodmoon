// Elements given to a call whose type is what the function around it returns.

declare const React: { createElement(...values: unknown[]): defined; Fragment: string };
declare function Box(props: { a?: unknown; b?: unknown; children?: unknown }): defined;
declare function wrap<T>(value: T): T;
declare function join(...values: unknown[]): defined;
interface Props {
	a?: number;
	inner?: { a: number };
	list?: ReadonlyArray<number>;
}

export function spread(props: Props) {
	return wrap(<Box {...props} />);
}

export const withMore = (props: Props) => wrap(<Box b={1} {...props} />);

export function worked(props: Props, count: number) {
	return join(count, <Box a={count + 1} b={props.inner?.a ?? 2} />);
}

export function nested(props: Props) {
	return wrap(
		<Box>
			{props.a !== undefined && <Box {...props.inner} />}
			{props.list?.map(item => <Box a={item} />)}
		</Box>,
	);
}

export function made(list: number[]) {
	return list.map(item => wrap(<Box a={item > 1 ? item : undefined} {...{ b: item }} />));
}

export function either(props: Props, flag: boolean) {
	return flag ? wrap(<><Box {...props} /></>) : join(<Box a={class { read() { return props.a; } }} />);
}
