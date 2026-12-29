// Where comments go when decorators leave.
interface Mark {
	(target: defined, key?: string, descriptor?: defined): never;
	_flamework_Decorator: never;
}
interface Given {
	_flamework_Parameters: never;
}
declare const On: ((...names: string[]) => Mark) & Given;

// Before.
@On("a") // Beside the decorator.
// Between.
export class First {
	// Before the field.
	@On() // Beside its decorator.
	// Between the field's.
	public a = 1; // Beside the field.
	// Last.
}
// After.

/* Block. */ @On("b", "c") /* near */ class Second {} // Beside.

class Third { @On() public a = 1 } print(1);

@On()
class Fourth {
	// Alone.
}

@On()
// Kept?
@On()
class Fifth {
	public a() {} // Beside the method.

	/* Last block. */
}
print(new First().a);
