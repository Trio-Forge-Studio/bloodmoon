declare global {
	interface GlobalRefused {
		own: number;
	}
	interface GlobalRefused {
		make(this: void, value: number): GlobalRefused;
	}
}
// ---
declare global { const refusedOne: GlobalRefused; } const text: string = refusedOne.make(1).own; // differs: TypeScript points at the variable
declare global { const refusedTwo: GlobalRefused; } const missing = refusedTwo.other; // differs: TypeScript points at the property
declare global { function refuseThree(value: number): GlobalRefused; } refuseThree("three");
zzUnknown(1);
function inner() { declare global { const innerGlobal: number; } }
namespace Inside { declare global { const nestedGlobal: number; } }
global { const looseGlobal: number; }
declare global { const wrongGlobal: Missing; }
declare global { const globalValue = zzUnknown; }
