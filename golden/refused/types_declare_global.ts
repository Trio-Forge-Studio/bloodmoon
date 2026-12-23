declare global {
	interface GlobalRefused {
		own: number;
	}
	function refuseGlobally(value: number): GlobalRefused;
}
// ---
const text: string = refuseGlobally(1).own;
refuseGlobally("one");
refuseLocally(1);
function inner() { declare global { const innerGlobal: number; } }
global { const looseGlobal: number; }
declare global { const wrongGlobal: Missing; }
declare global { const twiceGlobal: number; const twiceGlobal: string; }
declare global { interface GlobalRefused { own: string; } }
declare global { const globalValue = refuseLocally; }
declare global { let undefined: number; }
