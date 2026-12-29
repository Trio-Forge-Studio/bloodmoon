// rules: no-inner-declarations ["both", { "blockScopedFunctions": "disallow" }]
function a() {
	function b() {}
	var c = 1;
	if (c) {
		function d() {}
		async function e() {}
		var f = 1;
		let g = 1;
		print(d, e, f, g);
	}
	const h = () => {
		{
			function i() {}
			i();
		}
	};
	return [b, h];
}
if (a) {
	function j() {}
	var k = 1, l = 2;
	print(j, k, l);
}
if (a) var m = 1;
for (var n = 0; n < 1; n++) print(n);
for (var o of [1]) print(o);
export function p() {}
export default function () {}
export var q = 1;
declare namespace N {
	var r: number;
	function s(): void;
	export var t: number;
}
namespace O {
	function u() {}
	export function v() {}
	var w = 1;
	{
		function x() {}
	}
}
declare global {
	var y: number;
}
class P {
	static {
		function z() {}
		if (a) {
			function A() {}
			var B = 1;
		}
	}
	C() {
		while (a) {
			function D() {}
		}
	}
}
switch (a) {
	case a:
		function E() {}
		var F = 1;
}
declare var G: number;
