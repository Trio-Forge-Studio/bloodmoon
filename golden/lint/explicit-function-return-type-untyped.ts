// rules: @typescript-eslint/explicit-function-return-type [{ "allowTypedFunctionExpressions": false, "allowFunctionsWithoutTypeParameters": true }]
type Fn = <T>(a: T) => T;
const a: Fn = <T>(b: T) => b;
const c = () => 1;
function d<T>(a: T) { return a; }
function e() {}
function f<T>(a: T): T { return a; }
class A { a<T>(b: T) {} b() {} }
