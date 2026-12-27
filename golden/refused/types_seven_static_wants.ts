declare const b: boolean;
declare const n: number | undefined;
declare function same<T>(x: T): T;
// ---
const v: 9 = same(class { static a = [1]; });
same(class A { static a = [1]; static b = A.a; });
same({ k: class { static a = [1]; } });
same([class { static a = [1]; }]);
same<{ a: (n: number) => void }>(class { static a = n => print(n); });
const c: { a: (n: number) => void } = class { static a = n => print(n); };
same({ k: [class { static a = [1]; }] });
function f(a = class { static p = [1]; }) { return a; } f();
function f(a = class { static p = b; }, b = 1) { return a; } f();
const c = [class { static a = [1]; }]; same(c);
