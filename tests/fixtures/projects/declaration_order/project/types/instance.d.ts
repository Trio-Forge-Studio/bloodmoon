interface Instance {
	WaitForChild(name: string): LuaTuple<[1, 2]>;
	ring(name: string): "project";
}
