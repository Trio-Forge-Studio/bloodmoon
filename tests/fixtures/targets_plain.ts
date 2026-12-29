declare const a: any; declare const b: any; declare const n: number;
{
	let x; [x] = [n]; print(x);
}
{
	let x: any; ({ x } = { x: n });
}
{
	let x: any; ({ a: x } = { a: n });
}
{
	let x: any; ({ a: [x] } = { a: [n] });
}
{
	let x: any; [[x]] = [[n]];
}
{
	let x: any; [{ x }] = [{ x: n }];
}
{
	let x: any[]; x = [n];
}
{
	let x: any; [x = 1] = [n];
}
{
	let x: any[]; [x] = [[n]];
}
{
	let x: { y: any } = { y: 1 }; ({ y: x.y } = { y: n });
}
{
	let x: any; for ([x] of [[n]]) print(1);
}
{
	let x: any; for ({ x } of [{ x: n }]) print(1);
}
{
	let x: any; for (x of [n]) print(1);
}
