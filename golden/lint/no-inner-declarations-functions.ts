// rules: no-inner-declarations ["functions", { "blockScopedFunctions": "disallow" }]
if (game) {
	function a() {}
	var b = 1;
	print(a, b);
}
export {};
