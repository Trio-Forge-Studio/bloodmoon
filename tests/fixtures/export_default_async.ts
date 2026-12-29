// An `async` default export that has no name.
export default async function (value: Promise<number>): Promise<number> {
	return (await value) + 1;
}
