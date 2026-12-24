export {};
declare const nums: number[]; declare const pairs: Array<[number, number]>;
// ---
let a = 1; for (var a of nums) {}
const a = 1; for (var a of nums) {}
class A {} for (var A of nums) {}
function a() {} for (var a of nums) {}
let a = 1; for (var [a, b] of pairs) {}
let a = 1; for (var a = 0; a < 1; a++) {}
function f() { let a = 1; while (true) { for (var a of nums) {} } }
let a = 1; { var a = 2; }
for (const a of nums) { for (var a of nums) {} }
if (nums.size() > 0) { const a = 1; for (var a of nums) {} }
{ class A {} for (var A of nums) {} }
namespace N { let a = 1; export function f() {} for (var a of nums) {} }
