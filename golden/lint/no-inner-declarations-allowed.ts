// rules: no-inner-declarations ["both"]
if (game) {
	function a() {}
	var b = 1;
	print(a, b);
}
export {};
