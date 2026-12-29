// rules: @typescript-eslint/explicit-function-return-type [{ "allowConciseArrowFunctionExpressionsStartingWithVoid": true, "allowDirectConstAssertionInArrowFunctions": false, "allowExpressions": true, "allowFunctionsWithoutTypeParameters": false, "allowHigherOrderFunctions": false, "allowIIFEs": true }]
declare function use(...args: Array<unknown>): void;
const a = () => void use();
const b = () => 1 as const;
const c = () => () => 1;
const d = function () {};
use(() => 1);
(() => 1)();
(function () {})();
new Set([() => 1]);
const e = { a: () => 1, b() {}, c: function () {} };
class A { a() {} b = () => 1; get c() { return 1; } }
export default () => 1;
function f() { return () => 1; }
const g = [() => 1, () => void 0];
