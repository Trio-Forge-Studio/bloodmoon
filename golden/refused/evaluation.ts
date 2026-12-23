declare const value: object;
declare const either: CFrameConstructor | typeof Map;
class Own {}
// ---
value instanceof Own;
value instanceof CFrame;
value instanceof print;
value instanceof either;
function test<T extends CFrameConstructor | typeof Own>(made: T) { return value instanceof made; }
const made = print; value instanceof made;
