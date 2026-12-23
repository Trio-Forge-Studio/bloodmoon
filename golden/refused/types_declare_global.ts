declare global {
	interface GlobalRefused {
		own: number;
	}
	interface GlobalRefusals {
		make(this: void, value: number): GlobalRefused;
	}
	var refusals: GlobalRefusals;
}
// ---
const text: string = refusals.make(1).own; // differs: the message or its place
const missing = refusals.other; // differs: the message or its place
zzUnknown(1);
function inner() { declare global { const innerGlobal: number; } }
namespace Inside { declare global { const nestedGlobal: number; } }
global { const looseGlobal: number; }
declare global { const wrongGlobal: Missing; }
declare global { const globalValue = zzUnknown; }
