// ---
print($a);⏎declare const $a: string;
// ---
print($a);⏎declare function $a(): void;⏎print($a);
// ---
const f = () => $b;⏎const $b = 1;⏎print(f()); // missed: it goes by another name in Luau
// ---
declare const x: number;⏎switch (x) {⏎	case 1:⏎		let $c = 1;⏎		break;⏎	case 2:⏎		$c = 2;⏎		print($c);⏎} // missed: it goes by another name in Luau
