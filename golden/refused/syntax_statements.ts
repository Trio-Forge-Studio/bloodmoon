export {};
declare function f(...args: unknown[]): number;
// ---
let a = 1 let b = 2;
let = 1;
let a: number b;
const a;
const a = ;
const a = 1,;
const a = 1 +;
const a = (1;
const a = [1, 2;
const a = [1 2];
const a = { b: 1 c: 2 };
const a = { b: 1, c: };
const a = { b: 1;
const a = { b 1 }; // differs: the message or its place
const a = { b: 1, , c: 2 };
const a = { 1 };
const a = { "b" };
f(1 2);
f(1, 2;
f(1,, 2);
f(;
f(1, 2));
f() f();
if (true { f(); }
if true) { f(); }
if (true) f() else f();
if (true) { f(); } else;
if (true) { f();
if () { f(); }
else { f(); }
while (true { f(); }
while true { f(); }
do { f(); } while true;
do { f(); }
for (let i = 0; i < 3; i++ { f(); }
for (let i = 0, i < 3; i++) { f(); } // differs: the message or its place
for let i = 0; i < 3; i++) { f(); }
for (const i of) { f(); }
for (const i of [1] { f(); }
for (;;) { f(); break }}
for (const a, b of [1]) { f(); }
for (const a = 1 of [1]) { f(); }
switch (1) { case 1: f(); break; default: f(); default: f(); }
switch (1) { case 1 f(); }
switch (1) { f(); }
switch (1) case 1: f();
switch 1 { case 1: f(); }
switch (1) { case 1: f();
return 1;
break;
continue;
function g() { return 1
function g( { return 1; } // differs: the message or its place
function g() return 1;
function g(a b) { return 1; }
function g(a, , b) { return 1; }
function g(a: number = ) { return 1; }
function g(a: ) { return 1; }
function () { return 1; }
function g(): { return 1; }
function g(...a, b) { return 1; }
function g(1) { return 1; }
function g(a?: number, b) { return 1; }
}
)
]
f();}⏎f() f();
f(⏎f();⏎f();
const a = 1⏎const b = ⏎const c = 3;
const x = a b c;
const x = "abc;
const x = 'abc⏎const y = 1;
const x = `abc;
const x = `abc${1`; // wording: the message
const x = `abc${}`;
const x = `abc${1 2}`; // differs: the message or its place
const x = 1 ? 2;
const x = 1 ? 2 : ;
const x = 1 ? : 2;
const x = 0x;
const x = 0b2;
const x = 1_;
const x = 1__0;
const x = 3in [];
const x = 1e;
const x = "\u{110000}";
const x = "\xZ";
const x = #;
const x = @; // differs: the message or its place
const x = \;
/* abc
const x = 1 /* abc
constt a = 1;
funtion g() { return 1; }
retrun 1;
imprt a from "b";
clas A { b = 1 }
interfac A { b: number }
let x = () => ;
let x = (a, ) => 1;
let x = (a b) => 1;
let x = a => { return 1;
let x = (a) = > 1;
let x = (a)⏎=> 1;
new ;
f.;
f.1;
f?.;
f[; // differs: the message or its place
f[]; // differs: the message or its place
f[1; // wording: the message
const x = f. ;⏎f();
throw;
throw⏎f();
try { f(); }
try f(); catch { f(); }
try { f(); } catch f(); }
try { f(); } catch () { f(); }
catch { f(); }
finally { f(); }
delete ; // differs: the message or its place
typeof ;
-;
!;
1 = 2;
1++;
++f();
f() = 1;
const { a = { a: 1 };
const { a: } = { a: 1 };
const { a b } = { a: 1, b: 1 };
const { a };
const [a = [1];
const [a b] = [1, 2];
const [a];
const [...a, b] = [1, 2];
const { ...a, b } = { a: 1, b: 2 };
a: b: 1;
var 1 = 1;
const class = 1;
const if = 1;
let x = if;
let x = return;
(;
();
(1, );
(1 2);
a ?? b || c;
-1 ** 2;
