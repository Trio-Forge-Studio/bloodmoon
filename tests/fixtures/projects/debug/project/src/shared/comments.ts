// Nothing here is a macro, but every file is written anew.
export const one = 1; // After one.
// Alone.

/** Of two. */
export function two(a: number) {
	// First.
	const b = a; // After b.
	/* Between. */
	if (b > 1) {
		return b;
		// After the return.
	}
	// Before the end.
	return -b;
	// At the end.
}

class Three {
	// Before a field.
	a = 1; // After a field.
	// Before a method.
	b() {
		// Only this.
	}
	// At the end of the class.
}

switch (two(1)) {
	// Before a case.
	case 1:
		// In a case.
		print(1);
		break;
	// Before the default.
	default:
		print(new Three());
	// At the end of the switch.
}
print({
	// Before a property.
	a: 1, // After a property.
	// At the end of an object.
}); /* After the last, on
two lines. */ /* And */ // more.
// The last line.
/* And another. */
