export = Whole;
export as namespace Whole;
declare namespace Whole {
	interface Ref<T> { current: T }
	namespace Inner {
		interface Deep { deep: number }
	}
	enum Kind { One, Two }
	function makeRef<T>(value: T): Ref<T>;
	function deep(): Inner.Deep;
	function kind(): Kind;
}
