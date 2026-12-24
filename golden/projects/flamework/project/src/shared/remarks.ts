/**
	Tabs at the start of its lines,
		and more of them.
   Three spaces.
 */
export const first = 1;

/*
* Without a space before the star.
	* A tab before this one.
*/
export function second(x: number) {
	/* One line. */
	if (x > 1) {
		/*
			Deeper,
		and back,
	and out.
		 */
		print(x);
		/* the
		   end
			of a block */
	}
	switch (x) {
		case 1: {
			/* in a
				case */
			print(1);
			break;
		}
		case 2:
			/* without
	braces */
			print(2);
	}
	const list = [
		() => {
			/* in a
		list */
			print(3);
		},
	];
	const held = {
		run: () => {
			/* in an
		object */
			print(4);
		},
	};
	for (const f of list)
		/* alone
	there */
		f();
	return held;
}

  /* Two spaces in,
  and two again,
 and one,
	and a tab. */
export class Third {
	run() {
		/* in a
	method */
		print(5);
		// last of a method
	}
}
		/* Far in,
		as far,
	and less,
and not at all. */
print(first);
// The last of the file
/* goes
	away. */
