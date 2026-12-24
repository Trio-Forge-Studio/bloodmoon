declare function note(...args: unknown[]): any;

export default @note class A {
	@note m() {
		return 1;
	}
}

export @note abstract class B {
	@note x = 1;
}

@note export class C {}
