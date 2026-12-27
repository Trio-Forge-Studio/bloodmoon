// The same for a namespace that holds only types.
namespace math {
	export type Whole = number;
}
const half: math.Whole = math.floor(1.5);
print(half);
export = math;
