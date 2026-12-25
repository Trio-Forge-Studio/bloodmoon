// rules: no-empty-static-block
declare function use(...args: Array<unknown>): number;
class A { static {} static { } static { /* nothing */ } static { use(1); } static {
	// nothing
} static
/* here */ {
} static { ; } static { {} } }
use(A);
export {};
