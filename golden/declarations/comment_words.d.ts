interface B<X, Y> {
    x: X;
    y: Y;
}
interface H {
    a: string;
}
interface I2 {
    i: unknown;
}
type C = "a" | "b";
type D = "a";
type E = 1;
type F = 2;
declare namespace N {
    type B = 1;
}
declare namespace M {
    interface I {
        k: 1;
    }
    interface J<T> {
        j: T;
    }
    const s: unique symbol;
    namespace O {
        type P = 1;
        const q: 1;
    }
    namespace O2 {
        interface Z {
            z: 1;
        }
    }
}
declare const v: {
    w: <T>(x: T) => T;
};
declare class K<T> {
    t: T;
}
export type Q0_0 = N /** 1 */.B /** 3 */;
export type Q0_1 = N.
/** 2 */
B;
export type Q0_2 = N.B;
export type Q1_0 = B /** 1 */</** 2 */ C /** 3 */, /** 4 */ D /** 5 */> /** 6 */;
export type Q1_1 = B<
/** 1 */
C
/** 2 */
, 
/** 3 */
D
/** 4 */
>;
export type Q1_2 = B<// 1
C, // 3
D>;
export type Q2_0 = C /** 1 */ extends D /** 3 */ ? E /** 5 */ : F;
export type Q2_1 = C extends 
/** 1 */
D ? 
/** 3 */
E : 
/** 5 */
F;
export type Q2_2 = C extends D ? E : F;
export type Q3_0 = C extends infer U /** 3 */ extends string /** 5 */ ? U : F;
export type Q3_1 = C extends 
/** 1 */
infer 
/** 2 */
U extends 
/** 4 */
string ? 
/** 6 */
U : F;
export type Q3_2 = C extends infer U extends string ? U : F;
export type Q4_0 = H /** 1 */["a" /** 3 */] /** 4 */;
export type Q4_1 = H[
/** 1 */
"a"];
export type Q4_2 = H["a"];
export type Q5_0 = C /** 1 */[] /** 3 */;
export type Q5_1 = C[];
export type Q5_2 = C[];
export type Q6_0 = typeof v /** 2 */;
export type Q6_1 = typeof 
/** 1 */
v;
export type Q6_2 = typeof v;
export type Q7_0 = typeof v /** 2 */.w /** 4 */</** 5 */ C /** 6 */>;
export type Q7_1 = typeof 
/** 1 */
v.
/** 3 */
w<
/** 4 */
C
/** 5 */
>;
export type Q7_2 = typeof v.w</* 4 */ C>;
export type Q10_0 = `a${ /** 1 */C /** 2 */}b${ /** 3 */D /** 4 */}c` /** 5 */;
export type Q10_1 = `a${
/** 1 */
C
/** 2 */
}b${
/** 3 */
D
/** 4 */
}c`;
export type Q10_2 = `a${C}b${D}c`;
export type Q11_0 = [ /** 1 *//** 1 */ a /** 2 */: /** 3 */ C /** 4 */, /** 5 */ b /** 6 */? /** 7 */: /** 7 */ D /** 9 */, /** 10 */ ... /** 11 */c /** 12 */: /** 13 */ E[] /** 14 */];
export type Q11_1 = [
    /** 1 */
    a
    /** 2 */
    : 
    /** 3 */
    C
    /** 4 */
    ,
    /** 5 */
    b
    /** 6 */
    ?
    /** 6 */
    : 
    /** 8 */
    D
    /** 9 */
    ,
    /** 10 */
    ...
    /** 11 */
    c
    /** 12 */
    : 
    /** 13 */
    E[]
    /** 14 */
/** 14 */
];
export type Q11_2 = [
    a: C,
    b?: D,
    ...c: E[]
];
export type Q12_0 = [ /** 1 *//** 1 */ C /** 2 */? /** 3 */, /** 4 */ ...D[] /** 6 */];
export type Q12_1 = [
    /** 1 */
    C?
    /** 2 */
    ,
    /** 3 */
    ...
    /** 4 */
    D[]
    /** 5 */
/** 5 */
];
export type Q12_2 = [
    C?,
    ...D[]
];
export type Q13_0 = keyof C /** 2 */;
export type Q13_1 = keyof 
/** 1 */
C;
export type Q13_2 = keyof C;
export type Q14_0 = readonly C[] /** 2 */;
export type Q14_1 = readonly 
/** 1 */
C[];
export type Q14_2 = readonly C[];
export type Q16_0 = (C /** 2 */) /** 3 */[];
export type Q16_1 = (
/** 1 */
C)[];
export type Q16_2 = (C)[];
export declare function Q17_0(x: unknown): x /** 2 */ is C /** 4 */;
export declare function Q17_1(x: unknown): 
/** 1 */
x is 
/** 2 */
C;
export declare function Q17_2(x: unknown): x is C;
export declare function Q18_0(x: unknown): asserts /** 2 */ x /** 3 */ is C /** 5 */;
export declare function Q18_1(x: unknown): 
/** 1 */
asserts x is 
/** 3 */
C;
export declare function Q18_2(x: unknown): asserts x is C;
export declare function Q19_0(x: unknown): asserts /** 2 */ x /** 3 */;
export declare function Q19_1(x: unknown): 
/** 1 */
asserts x;
export declare function Q19_2(x: unknown): asserts x;
export type Q20_0 = {
    [K /** 3 */ in C /** 5 */]: D /** 8 */;
};
export type Q20_1 = {
    [
    /** 2 */
    K in 
    /** 4 */
    C]: 
    /** 7 */
    D;
};
export type Q20_2 = {
    [K in C]: D;
};
export type Q21_0 = {
    readonly /** 2 */ [K /** 4 */ in C /** 6 */ as D /** 8 */]? /** 10 */: E /** 12 */;
};
export type Q21_1 = {
    /** 1 */
    readonly [
    /** 3 */
    K in 
    /** 5 */
    C as 
    /** 7 */
    D]
    /** 9 */
    ?: 
    /** 11 */
    E;
};
export type Q21_2 = {
    readonly [K in C as D]?: E;
};
export type Q22_0 = {
    - /** 2 */readonly [K /** 5 */ in C /** 7 */]- /** 9 */?: E /** 12 */;
};
export type Q22_1 = {
    /** 1 */
    -readonly [
    /** 4 */
    K in 
    /** 6 */
    C]
    /** 8 */
    -?: 
    /** 11 */
    E;
};
export type Q22_2 = {
    -readonly [K in C]-?: E;
};
export type Q23_0 = new (/** 3 */ a /** 4 */: C /** 6 */) => D /** 9 */;
export type Q23_1 = 
/** 1 */
new (
/** 3 */
a: 
/** 5 */
C
/** 6 */
) => 
/** 8 */
D;
export type Q23_2 = new (// 3
a: C) => D;
export type Q24_0 = abstract /** 2 */ new () => D /** 7 */;
export type Q24_1 = 
/** 1 */
abstract new () => 
/** 6 */
D;
export type Q24_2 = abstract new () => D;
export type Q25_0 = </** 2 */ T /** 3 */ extends C /** 5 */ = D /** 7 */>(/** 9 */ a /** 10 */? /** 11 */: C /** 13 */, /** 14 */ ... /** 15 */b /** 16 */: D[] /** 18 */) => D /** 21 */;
export type Q25_1 = 
/** 1 */
<
/** 2 */
T extends 
/** 4 */
C = 
/** 6 */
D
/** 7 */
>(
/** 9 */
a
/** 10 */
?: 
/** 12 */
C
/** 13 */
, 
/** 14 */
...
/** 15 */
b: 
/** 17 */
D[]
/** 18 */
) => 
/** 20 */
D;
export type Q25_2 = </* 2 */ T extends C = D>(// 9
a?: C, /* 14 */ ...b: D[]) => D;
export type Q26_0 = -1 /** 2 */;
export type Q26_1 = -
/** 1 */
1;
export type Q26_2 = -1;
export type Q27_0 = /** 2 */ C /** 3 */ | /** 4 */ D /** 5 */;
export type Q27_1 = 
/** 1 */
/** 2 */
C
/** 3 */
 | 
/** 4 */
D;
export type Q27_2 = /* 2 */ C | /* 4 */ D;
export type Q28_0 = /** 2 */ C /** 3 */ & /** 4 */ D /** 5 */;
export type Q28_1 = 
/** 1 */
/** 2 */
C
/** 3 */
 & 
/** 4 */
D;
export type Q28_2 = /* 2 */ C & /* 4 */ D;
export interface Q29_0 /** 2 */ {
    a /** 4 */? /** 5 */: C /** 7 */; /** 8 */
    b /** 9 */: D; /** 11 */
} /** 12 */
export interface Q29_1 {
    /** 2 */
    a
    /** 3 */
    ?: 
    /** 5 */
    C;
    /** 7 */
    b: 
    /** 9 */
    D;
}
/** 11 */
export interface Q29_2 {
    a?: C;
    b: D;
}
export interface Q30_0 {
    readonly /** 2 */ a /** 3 */: C /** 5 */; /** 6 */
    m /** 7 */? /** 8 */(): D /** 12 */; /** 13 */
    n /** 14 */</** 15 */ T /** 16 */>(/** 18 */ x /** 19 */: T /** 21 */): D; /** 24 */
}
export interface Q30_1 {
    /** 1 */
    readonly a: 
    /** 3 */
    C;
    /** 5 */
    m
    /** 6 */
    ?(): 
    /** 10 */
    D;
    /** 12 */
    n<
    /** 14 */
    T
    /** 15 */
    >(
    /** 17 */
    x: 
    /** 19 */
    T
    /** 20 */
    ): 
    /** 22 */
    D;
}
export interface Q30_2 {
    readonly a: C;
    m?(): D;
    n</* 14 */ T>(// 17
    x: T): D;
}
export interface Q31_0 {
    [/** 2 */ k /** 3 */: string /** 5 */]: D /** 8 */; /** 9 */
    readonly /** 10 */ [/** 11 */ k /** 12 */: number /** 14 */]: D; /** 17 */
}
export interface Q31_1 {
    /** 1 */
    [
        /** 2 */
        k: 
        /** 4 */
        string
        /** 5 */
    ]: 
    /** 7 */
    D;
    /** 9 */
    readonly [
        /** 10 */
        k: 
        /** 12 */
        number
        /** 13 */
    ]: 
    /** 15 */
    D;
}
export interface Q31_2 {
    [/* 2 */ k: string]: D;
    readonly [/* 10 */ k: number]: D;
}
export interface Q32_0 {
    (/** 2 */ x /** 3 */: C /** 5 */): D /** 8 */; /** 9 */
    new (/** 11 */ x /** 12 */? /** 13 */: C /** 15 */): D; /** 18 */
}
export interface Q32_1 {
    /** 1 */
    (
    /** 2 */
    x: 
    /** 4 */
    C
    /** 5 */
    ): 
    /** 7 */
    D;
    /** 9 */
    new (
    /** 11 */
    x
    /** 12 */
    ?: 
    /** 14 */
    C
    /** 15 */
    ): 
    /** 17 */
    D;
}
export interface Q32_2 {
    (/* 2 */ x: C): D;
    new (// 11
    x?: C): D;
}
export interface Q33_0 {
    get /** 2 */ a /** 3 */(): C /** 7 */; /** 8 */
    set /** 9 */ a /** 10 */(/** 11 */ v /** 12 */: C /** 14 */); /** 16 */
}
export interface Q33_1 {
    /** 1 */
    get 
    /** 2 */
    a(): 
    /** 6 */
    C;
    /** 8 */
    set 
    /** 9 */
    a(
    /** 11 */
    v: 
    /** 13 */
    C
    /** 14 */
    );
}
export interface Q33_2 {
    get a(): C;
    set a(// 11
    v: C);
}
export interface Q34_0 /** 1 */</** 2 */ T /** 3 */ extends C /** 5 */>/** 6 */  extends /** 7 */ B /** 8 */</** 9 */ C /** 10 */, /** 11 */ D /** 12 */> /** 13 */, /** 14 */ H /** 15 */ {
}
export interface Q34_1<
/** 2 */
T extends 
/** 4 */
C
/** 5 */
>
/** 6 */
 extends 
/** 7 */
B<
/** 9 */
C
/** 10 */
, 
/** 11 */
D
/** 12 */
>
/** 13 */
, 
/** 14 */
H {
}
export interface Q34_2</* 2 */ T extends C>/* 6 */  extends // 7
B<// 9
C, // 11
D>, /* 14 */ H {
}
export interface Q35_0 extends /** 1 */ M /** 2 */. /** 3 */I /** 4 */, /** 5 */ M /** 6 */. /** 7 */J /** 8 */</** 9 */ C /** 10 */> /** 11 */ {
}
export interface Q35_1 extends 
/** 1 */
M
    /** 2 */
    .
        /** 3 */
        I
/** 4 */
, 
/** 5 */
M
    /** 6 */
    .
        /** 7 */
        J<
/** 9 */
C
/** 10 */
> {
}
export interface Q35_2 extends // 1
M.
    I, // 5
M.
    J<// 9
C> {
}
export type Q36_0 /** 2 */</** 3 */ T /** 4 */> = T /** 7 */;
export type Q36_1<
/** 2 */
T
/** 3 */
> = 
/** 5 */
T;
export type Q36_2</* 2 */ T> = T;
export declare /** 1 */ function Q37_0 /** 3 */</** 4 */ T /** 5 */>(/** 7 */ a /** 8 */: T /** 10 */, /** 11 */ b /** 12 */? /** 13 */: C /** 15 */, /** 16 */ ... /** 17 */c /** 18 */: D[] /** 20 */): T /** 23 */;
export declare function 
/** 1 */
Q37_1<
/** 3 */
T
/** 4 */
>(
/** 6 */
a: 
/** 8 */
T
/** 9 */
, 
/** 10 */
b
/** 11 */
?: 
/** 13 */
C
/** 14 */
, 
/** 15 */
...
/** 16 */
c: 
/** 18 */
D[]
/** 19 */
): 
/** 21 */
T;
export declare function Q37_2<// 3
T>(/* 6 */ a: T, /* 10 */ b?: C, // 15
...c: D[]): T;
export declare /** 1 */ const /** 2 */ Q38_0 /** 3 */: C /** 5 */;
export declare const 
/** 1 */
Q38_1: 
/** 3 */
C;
export declare const // 1
Q38_2: C;
export declare /** 1 */ let /** 2 */ Q39_0 /** 3 */: C /** 5 */, /** 6 */ Q39_0b /** 7 */: D /** 9 */;
export declare let 
/** 1 */
Q39_1: 
/** 3 */
C
/** 4 */
, 
/** 5 */
Q39_1b: 
/** 7 */
D;
export declare let // 1
Q39_2: C, // 5
Q39_2b: D;
export declare /** 1 */ class /** 2 */ Q40_0 /** 3 */</** 4 */ T /** 5 */>/** 6 */  extends /** 7 */ K /** 8 */</** 9 */ C /** 10 */> /** 11 *//** 11 */  implements /** 12 */ H /** 13 */, /** 14 */ I2 /** 15 */ {
    a /** 17 */: string /** 19 */; /** 20 */
    i /** 21 */: T /** 23 */; /** 24 */
}
export declare class 
/** 1 */
Q40_1<
/** 3 */
T
/** 4 */
>
/** 5 */
 extends 
/** 6 */
K<
/** 8 */
C
/** 9 */
>
/** 10 */
 implements 
/** 11 */
H
/** 12 */
, 
/** 13 */
I2 {
    /** 15 */
    a: 
    /** 17 */
    string;
    /** 19 */
    i: 
    /** 21 */
    T;
}
export declare class Q40_2<// 3
T>// 5
 extends /* 6 */ K</* 8 */ C>/* 10 */  implements // 11
H, // 13
I2 {
    a: string;
    i: T;
}
export declare /** 1 */ abstract /** 2 */ class /** 3 */ Q41_0 /** 4 */ {
    readonly /** 6 */ a /** 7 */? /** 8 */: C /** 10 */; /** 11 */
    static /** 12 */ b /** 13 */: D /** 15 */; /** 16 */
    protected /** 17 */ abstract /** 18 */ c /** 19 */: D /** 21 */; /** 22 */
    private /** 23 */ d /** 24 */; /** 25 */
    m /** 26 */? /** 27 */(/** 28 */ a /** 29 */: C /** 31 */): D /** 34 */; /** 35 */
    constructor(/** 37 */ a /** 38 */: C /** 40 */); /** 42 */
    get /** 43 */ g /** 44 */(): C /** 48 */; /** 49 */
    set /** 50 */ g /** 51 */(/** 52 */ v /** 53 */: C /** 55 */); /** 57 */
}
export declare abstract class 
/** 1 */
Q41_1 {
    /** 3 */
    readonly a
    /** 4 */
    ?: 
    /** 6 */
    C;
    /** 8 */
    static 
    /** 9 */
    b: 
    /** 11 */
    D;
    /** 13 */
    protected abstract c: 
    /** 15 */
    D;
    /** 17 */
    private d;
    /** 19 */
    m
    /** 20 */
    ?(
    /** 22 */
    a: 
    /** 24 */
    C
    /** 25 */
    ): 
    /** 27 */
    D;
    /** 29 */
    constructor(
    /** 31 */
    a: 
    /** 33 */
    C
    /** 34 */
    );
    /** 36 */
    get 
    /** 37 */
    g(): 
    /** 41 */
    C;
    /** 43 */
    set 
    /** 44 */
    g(
    /** 46 */
    v: 
    /** 48 */
    C
    /** 49 */
    );
}
export declare abstract class Q41_2 {
    readonly a?: C;
    static b: D;
    protected abstract c: D;
    private d;
    m?(/* 22 */ a: C): D;
    constructor(// 31
    a: C);
    get g(): C;
    set g(/* 46 */ v: C);
}
export declare /** 1 */ enum Q42_0 /** 3 */ {
    a /** 5 */,/** 6 */
    b /** 7 */ = /** 8 */ 2 /** 9 */,/** 10 */
    c /** 11 */
}
export declare enum 
/** 1 */
Q42_1 {
    /** 3 */
    a
    /** 4 */
    ,
    /** 5 */
    b 
    /** 6 */
    = 2
    /** 8 */
    ,
    /** 9 */
    c
    /** 10 */
}
export declare enum Q42_2 {
    a,// 5
    b = 2,// 9
    c
}
export declare /** 1 */ const /** 2 */ enum Q43_0 /** 4 */ {
    a /** 6 */ = /** 7 */ 1 /** 8 */
}
export declare const enum 
/** 2 */
Q43_1 {
    /** 4 */
    a 
    /** 5 */
    = 1
    /** 7 */
}
export declare const enum Q43_2 {
    a = 1
}
export declare /** 1 */ namespace Q44_0 /** 3 */ { /** 4 */
    type T /** 6 */ = C /** 8 */; /** 9 */
}
export declare namespace Q44_1 
/** 1 */
{
    /** 2 */
    type T = 
    /** 4 */
    C;
    /** 6 */
}
export declare namespace Q44_2 {
    type T = C;
}
export declare /** 1 */ namespace Q45_0 /** 3 */.B2 /** 5 */ { /** 6 */
    const /** 7 */ x /** 8 */: C /** 10 */; /** 11 */
}
export declare namespace Q45_1.
/** 2 */
B2 
/** 3 */
{
    /** 4 */
    const 
    /** 5 */
    x: 
    /** 7 */
    C;
    /** 9 */
}
export declare namespace Q45_2.B2 {
    const // 5
    x: C;
}
export type Q46_0 = {
    a /** 2 */: C /** 4 */; /** 5 */
    b /** 6 */: D; /** 8 */
};
export type Q46_1 = {
    /** 1 */
    a: 
    /** 3 */
    C;
    /** 5 */
    b: 
    /** 7 */
    D;
};
export type Q46_2 = {
    a: C;
    b: D;
};
export type Q47_0 = {
    [M /** 3 */. /** 4 */s /** 5 */] /** 6 */: C; /** 8 */
};
export type Q47_1 = {
    /** 1 */
    [
    /** 2 */
    M
        /** 3 */
        .
            /** 4 */
            s]: 
    /** 7 */
    C;
};
export type Q47_2 = {
    [M
        .s]: C;
};
export type Q48_0 = B<{
    a /** 2 */: C; /** 4 */
} /** 5 */, /** 6 */ D>;
export type Q48_1 = B<{
    /** 1 */
    a: 
    /** 3 */
    C;
}
/** 5 */
, 
/** 6 */
D>;
export type Q48_2 = B<{
    a: C;
}, /* 6 */ D>;
export type Q49_0 = M /** 1 */.O /** 3 */.P /** 5 */;
export type Q49_1 = M.
/** 2 */
O.
/** 4 */
P;
export type Q49_2 = M.O.P;
export type Q50_0 = M /** 1 */.J /** 3 */</** 4 */ C /** 5 */> /** 6 */;
export type Q50_1 = M.
/** 2 */
J<
/** 3 */
C
/** 4 */
>;
export type Q50_2 = M.J<// 3
C>;
export type Q51_0 = typeof M /** 2 */.O /** 4 */.q /** 6 */;
export type Q51_1 = typeof 
/** 1 */
M.
/** 3 */
O.
/** 5 */
q;
export type Q51_2 = typeof M.O.q;
export declare function Q52_0 /** 1 */(/** 2 */ a /** 3 */?: C /** 5 */ /** 7 */, /** 8 */ b /** 9 */?: D /** 11 */ /** 13 */): D /** 16 */;
export declare function Q52_1(
/** 2 */
a?: 
/** 4 */
C
/** 7 */
, 
/** 8 */
b?: 
/** 10 */
D
/** 13 */
): 
/** 15 */
D;
export declare function Q52_2(/* 2 */ a?: C, /* 8 */ b?: D): D;
export declare class Q53_0 /** 1 */ {
    x /** 34 */: C; /** 36 */
    readonly /** 38 */ y /** 39 */: D; /** 41 */
    a /** 3 */: C /** 5 */; /** 8 */
    b /** 9 */: number; /** 12 */
    static /** 13 */ readonly /** 14 */ c /** 15 */ = /** 16 */ 1; /** 18 */
    m /** 19 */(/** 20 */ a /** 21 */: C /** 23 */): D /** 26 */; /** 30 */
    constructor(/** 32 */ x /** 34 */: C /** 36 */, /** 37 */ y /** 39 */: D /** 41 */); /** 44 */
}
export declare class Q53_1 {
    /** 31 */
    x: 
    /** 33 */
    C;
    /** 35 */
    readonly y: 
    /** 37 */
    D;
    /** 2 */
    a: 
    /** 4 */
    C;
    /** 8 */
    b: number;
    /** 12 */
    static 
    /** 13 */
    readonly c 
    /** 14 */
    = 1;
    /** 17 */
    m(
    /** 19 */
    a: 
    /** 21 */
    C
    /** 22 */
    ): 
    /** 24 */
    D;
    /** 29 */
    constructor(
    /** 31 */
    x: 
    /** 33 */
    C
    /** 34 */
    , 
    /** 35 */
    y: 
    /** 37 */
    D
    /** 38 */
    );
}
export declare class Q53_2 {
    x: C;
    readonly y: D;
    a: C;
    b: number;
    static readonly c = 1;
    m(// 19
    a: C): D;
    constructor(// 31
    x: C, // 35
    y: D);
}
export declare const /** 1 */ Q54_0 /** 2 */: (/** 4 */ a: C /** 7 */, /** 8 */ b?: D /** 12 */) => D /** 15 */ /** 17 */;
export declare const /** 1 */ Q55_0 /** 2 */: C /** 4 */ /** 6 */;
export declare const 
/** 1 */
Q55_1: 
/** 3 */
C;
export declare const // 1
Q55_2: C;
export declare const /** 1 */ Q56_0 /** 2 */: {
    a: number; /** 7 */
    m(a: C /** 13 */): D /** 16 */; /** 21 */
    b: (z: C /** 28 */) => number; /** 31 */
} /** 32 */;
export declare const // 1
Q56_2: {
    a: number;
    m(a: C): D;
    b: (z: C) => number;
};
export declare enum Q57_0 /** 2 */ {
    a = /** 5 */ 0 /** 4 */,/** 5 */
    b /** 6 */ = /** 7 */ 2 /** 8 */,/** 9 */
    c = 3 /** 10 */
}
export declare enum 
/** 1 */
Q57_1 {
    /** 3 */
    a 
    /** 4 */
    = 0
    /** 4 */
    ,
    /** 5 */
    b 
    /** 6 */
    = 2
    /** 8 */
    ,
    /** 9 */
    c 
    /** 10 */
    = 3
    /** 10 */
}
export declare enum Q57_2 {
    a = 0,// 5
    b = 2,// 9
    c = 3
}
export declare const /** 1 */ Q58_0 /** 2 */ = /** 3 */ 1 /** 4 */;
export declare const 
/** 1 */
Q58_1 
/** 2 */
= 1;
export declare const // 1
Q58_2 = 1;
export declare const Q59_0 /** 1 */ = /** 2 */ -1 /** 4 */;
export declare const Q59_1 
/** 1 */
= -1;
export declare const Q59_2 = -1;
export declare let Q60_0 /** 1 */: number /** 3 */, /** 4 */ Q60_0b /** 5 */: number /** 7 */;
export declare let Q60_1: number
/** 3 */
, 
/** 4 */
Q60_1b: number;
export declare let Q60_2: number, /* 4 */ Q60_2b: number;
export interface Q61_0 /** 1 *//** 1 */  extends /** 2 */ H /** 3 */ {
}
export interface Q61_1
/** 1 */
 extends 
/** 2 */
H {
}
export interface Q61_2// 1
 extends /* 2 */ H {
}
export declare class Q62_0 /** 1 *//** 1 */  extends /** 2 */ K /** 3 */</** 4 */ C /** 5 */> /** 6 */ {
}
export declare class Q62_1
/** 1 */
 extends 
/** 2 */
K<
/** 4 */
C
/** 5 */
> {
}
export declare class Q62_2// 1
 extends /* 2 */ K</* 4 */ C> {
}
export declare class Q63_0 extends /** 1 */ K<C> /** 2 *//** 2 */  implements /** 3 */ H /** 4 */ {
    a: string; /** 5 */
}
export declare class Q63_1 extends 
/** 1 */
K<C>
/** 2 */
 implements 
/** 3 */
H {
    a: string;
}
export declare class Q63_2 extends // 1
K<C>/* 2 */  implements // 3
H {
    a: string;
}
export declare class Q64_0 {
    m /** 1 */? /** 2 */(/** 3 */ ... /** 4 */a /** 5 */: C[] /** 7 */): D /** 10 */; /** 11 */
    get /** 12 */ g /** 13 */(): C /** 16 */; /** 17 */
    static /** 18 */ set /** 19 */ h /** 20 */(/** 21 */ v /** 22 */: C /** 24 */); /** 26 */
}
export declare class Q64_1 {
    m
    /** 1 */
    ?(
    /** 3 */
    ...
    /** 4 */
    a: 
    /** 6 */
    C[]
    /** 7 */
    ): 
    /** 9 */
    D;
    /** 11 */
    get 
    /** 12 */
    g(): 
    /** 15 */
    C;
    /** 17 */
    static 
    /** 18 */
    set 
    /** 19 */
    h(
    /** 21 */
    v: 
    /** 23 */
    C
    /** 24 */
    );
}
export declare class Q64_2 {
    m?(// 3
    ...a: C[]): D;
    get g(): C;
    static set h(// 21
    v: C);
}
export declare class Q65_0 {
    m /** 1 */? /** 2 */(/** 3 */ a /** 4 */? /** 5 */: C /** 7 */, /** 8 */ ... /** 9 */b /** 10 */: D[] /** 12 */): void;
    constructor(/** 15 */ a /** 16 */? /** 17 */: C /** 19 */, /** 20 */ ... /** 21 */b /** 22 */: D[] /** 24 */);
    get g /** 29 */(): C /** 32 */;
}
export declare class Q65_1 {
    m
    /** 1 */
    ?(
    /** 3 */
    a
    /** 4 */
    ?: 
    /** 6 */
    C
    /** 7 */
    , 
    /** 8 */
    ...
    /** 9 */
    b: 
    /** 11 */
    D[]
    /** 12 */
    ): void;
    constructor(
    /** 15 */
    a
    /** 16 */
    ?: 
    /** 18 */
    C
    /** 19 */
    , 
    /** 20 */
    ...
    /** 21 */
    b: 
    /** 23 */
    D[]
    /** 24 */
    );
    get 
    /** 27 */
    g(): 
    /** 30 */
    C;
}
export declare class Q65_2 {
    m?(// 3
    a?: C, /* 8 */ ...b: D[]): void;
    constructor(// 15
    a?: C, /* 20 */ ...b: D[]);
    get g(): C;
}
export declare function Q66_0(/** 1 */ a /** 2 */? /** 3 */: C /** 5 */, /** 6 */ ... /** 7 */b /** 8 */: D[] /** 10 */): void;
export declare function Q66_1(
/** 1 */
a
/** 2 */
?: 
/** 4 */
C
/** 5 */
, 
/** 6 */
...
/** 7 */
b: 
/** 9 */
D[]
/** 10 */
): void;
export declare function Q66_2(// 1
a?: C, /* 6 */ ...b: D[]): void;
export declare const Q67_0: (/** 1 */ a?: C /** 5 */, /** 6 */ ... /** 7 */b: D[] /** 10 */) => number /** 13 */;
export declare const Q68_0: {
    m(a?: C /** 7 */, ...b: D[] /** 12 */): D /** 15 */; /** 17 */
};
export declare const Q68_1: {
    /** 1 */
    m(a?: 
    /** 6 */
    C, ...b: 
    /** 11 */
    D[]): 
    /** 14 */
    D;
};
export declare const Q68_2: {
    m(a?: C, ...b: D[]): D;
};
export type Q69_0 = {
    readonly /** 2 */ a /** 3 */? /** 4 */: C /** 6 */; /** 7 */
    m /** 8 */? /** 9 */(/** 10 */ a /** 11 */? /** 12 */: C /** 14 */): D; /** 17 */
};
export type Q69_1 = {
    /** 1 */
    readonly a
    /** 2 */
    ?: 
    /** 4 */
    C;
    /** 6 */
    m
    /** 7 */
    ?(
    /** 9 */
    a
    /** 10 */
    ?: 
    /** 12 */
    C
    /** 13 */
    ): 
    /** 15 */
    D;
};
export type Q69_2 = {
    readonly a?: C;
    m?(// 9
    a?: C): D;
};
export import /** 1 */ Q70_0 /** 2 */ = /** 3 */ M /** 4 */.O /** 6 */;
export import 
/** 1 */
Q70_1 
/** 2 */
= 
/** 3 */
M.
/** 5 */
O;
export import Q70_2 = M.O;
export declare const Q71_0: unique symbol /** 2 */;
export declare const Q71_1: unique 
/** 1 */
symbol;
export declare const Q71_2: unique symbol;
export declare enum Q72_0 {
    "a" /** 2 */ = /** 3 */ 1 /** 4 */,/** 5 */
    b /** 6 */ = /** 7 */ -2 /** 9 */,/** 10 */
    c /** 11 */ = /** 12 */ 1 /** 13 */
}
export declare enum Q72_1 {
    /** 1 */
    "a" 
    /** 2 */
    = 1
    /** 4 */
    ,
    /** 5 */
    b 
    /** 6 */
    = -2
    /** 9 */
    ,
    /** 10 */
    c 
    /** 11 */
    = 1
    /** 13 */
}
export declare enum Q72_2 {
    "a" = 1,// 5
    b = -2,/* 10 */
    c = 1
}
export declare namespace Q73_0 { /** 1 */ } /** 2 */
export declare namespace Q73_1 {
    /** 1 */
}
/** 2 */
export declare namespace Q73_2 {
}
export interface Q74_0</** 1 */ in /** 2 */ out /** 3 */ T /** 4 */> {
    a: T;
}
export interface Q74_1<
/** 1 */
in out T
/** 2 */
> {
    a: T;
}
export interface Q74_2<// 1
in out T> {
    a: T;
}
export declare class Q75_0</** 1 */ const /** 2 */ T /** 3 */> {
    a: T; /** 8 */
}
export declare class Q75_1<
/** 1 */
const T
/** 2 */
> {
    a: 
    /** 6 */
    T;
}
export declare class Q75_2<// 1
const T> {
    a: T;
}
export declare abstract class Q76_0 /** 3 */ {
    abstract /** 5 */ a /** 6 */: C /** 8 */; /** 9 */
    protected /** 10 */ abstract /** 11 */ m /** 12 */(): D /** 16 */; /** 17 */
    private /** 18 */ m2 /** 19 */; /** 23 */
    private /** 24 */ x /** 25 */; /** 28 */
}
export declare abstract class 
/** 1 */
Q76_1 {
    /** 3 */
    abstract a: 
    /** 5 */
    C;
    /** 7 */
    protected abstract m(): 
    /** 11 */
    D;
    /** 13 */
    private m2;
    /** 18 */
    private x;
}
export declare abstract class Q76_2 {
    abstract a: C;
    protected abstract m(): D;
    private m2;
    private x;
}
export type Q77_0 = [ /** 1 */] /** 2 */;
export type Q77_1 = [
/** 1 */
];
export type Q77_2 = [
];
export type Q78_0 = {} /** 2 */;
export type Q78_1 = {};
export type Q78_2 = {};
export type Q79_0 = B</** 1 */ {
    readonly /** 3 */ [/** 4 */ k /** 5 */: string /** 7 */]: D; /** 10 */
} /** 11 */, /** 12 */ D /** 13 */>;
export type Q79_1 = B<
/** 1 */
{
    /** 2 */
    readonly [
        /** 3 */
        k: 
        /** 5 */
        string
        /** 6 */
    ]: 
    /** 8 */
    D;
}
/** 10 */
, 
/** 11 */
D
/** 12 */
>;
export type Q79_2 = B<// 1
{
    readonly [// 3
        k: string]: D;
}, // 11
D>;
export declare function Q80_0(/** 1 */ { /** 2 */ a /** 3 */ } /** 4 */: {
    a /** 7 */: C; /** 9 */
} /** 10 */, /** 11 */ [/** 12 */ b /** 13 */] /** 14 */: [ /** 16 *//** 16 */ D /** 17 */] /** 18 */): void /** 21 */;
export declare function Q80_1(
/** 1 */
{ 
/** 2 */
a
/** 3 */
 }: 
/** 5 */
{
    /** 6 */
    a: 
    /** 8 */
    C;
}
/** 10 */
, 
/** 11 */
[
/** 12 */
b
/** 13 */
]: 
/** 15 */
[
    /** 16 */
    D
    /** 17 */
/** 17 */
]
/** 18 */
): 
/** 20 */
void;
export declare function Q80_2(// 1
{ /* 2 */ a }: {
    a: C;
}, // 11
[/* 12 */ b]: [
    D
]): void;
export declare function Q81_0(/** 1 */ this /** 2 */: C /** 4 */, /** 5 */ a /** 6 */: D /** 8 */): asserts /** 12 */ a /** 13 */ is "a" /** 15 */;
export declare function Q81_1(
/** 1 */
this: 
/** 3 */
C
/** 4 */
, 
/** 5 */
a: 
/** 7 */
D
/** 8 */
): 
/** 11 */
asserts a is 
/** 13 */
"a";
export declare function Q81_2(// 1
this: C, // 5
a: D): asserts a is "a";
export /** 1 */ type /** 2 */ { /** 3 */ C /** 4 */ as /** 5 */ Q83_0 /** 6 */ } /** 7 */;
export 
/** 1 */
type 
/** 2 */
{ 
/** 3 */
C 
/** 4 */
as 
/** 5 */
Q83_1
/** 6 */
 };
export type { // 3
C as Q83_2 };
export /** 1 */ import /** 2 */ Q84_0 /** 3 */ = /** 4 */ M /** 5 */.O /** 7 */;
export 
/** 1 */
import 
/** 2 */
Q84_1 
/** 3 */
= 
/** 4 */
M.
/** 6 */
O;
export import Q84_2 = M.O;
export declare class Q85_0 {
    [M /** 3 */. /** 4 */s /** 5 */] /** 6 */: C /** 8 */; /** 11 */
    static /** 12 */ ["q" /** 14 */] /** 15 */: number; /** 18 */
    z /** 20 */: C /** 22 */; /** 23 */
    readonly w /** 26 */ = /** 27 */ 1; /** 28 */
}
export declare class Q85_1 {
    /** 1 */
    [
    /** 2 */
    M
        /** 3 */
        .
            /** 4 */
            s]: 
    /** 7 */
    C;
    /** 11 */
    static 
    /** 12 */
    [
    /** 13 */
    "q"]: number;
    /** 18 */
    z: 
    /** 20 */
    C;
    /** 22 */
    readonly w 
    /** 23 */
    = 1;
}
export declare class Q85_2 {
    [M
        .s]: C;
    static ["q"]: number;
    z: C;
    readonly w = 1;
}
export declare class Q86_0<T> {
    a: number;
}
export declare class Q86_1<T> {
    a: number;
}
export declare class Q86_2<T> {
    a: number;
}
export interface Q87_0<T> {
    a: T;
}
export interface Q87_1<T> {
    a: T;
}
export interface Q87_2<T> {
    a: T;
}
export type Q88_0<T> = T;
export type Q88_1<T> = T;
export type Q88_2<T> = T;
export declare class Q89_0 {
    static /** 2 */ readonly /** 3 */ a /** 4 */ = /** 5 */ 1; /** 7 */
    static /** 8 */ [/** 9 */ k /** 10 */: string /** 12 */]: unknown /** 15 */; /** 16 */
}
export declare class Q89_1 {
    /** 1 */
    static 
    /** 2 */
    readonly a 
    /** 3 */
    = 1;
    /** 6 */
    static [
        /** 8 */
        k: 
        /** 10 */
        string
        /** 11 */
    ]: 
    /** 13 */
    unknown;
}
export declare class Q89_2 {
    static readonly a = 1;
    static [/* 8 */ k: string]: unknown;
}
export declare function Q90_0(... /** 1 */[/** 2 */ a /** 3 */, /** 4 */ b /** 5 */] /** 6 */: [C, D]): {
    (/** 9 */ a /** 10 */: C /** 12 */): D /** 15 */; /** 16 */
    q /** 17 */: 1; /** 19 */
} /** 20 */;
export declare function Q90_1(...
/** 1 */
[
/** 2 */
a
/** 3 */
, 
/** 4 */
b
/** 5 */
]: 
/** 7 */
[
    C,
    D
]): {
    /** 8 */
    (
    /** 9 */
    a: 
    /** 11 */
    C
    /** 12 */
    ): 
    /** 14 */
    D;
    /** 16 */
    q: 
    /** 18 */
    1;
};
export declare function Q90_2(...[/* 2 */ a, /* 4 */ b]: [
    C,
    D
]): {
    (// 9
    a: C): D;
    q: 1;
};
export type Q91_0 = {
    get /** 2 */ a /** 3 */(): C /** 7 */; /** 8 */
    set /** 9 */ a /** 10 */(/** 11 */ v /** 12 */: C /** 14 */); /** 16 */
};
export type Q91_1 = {
    /** 1 */
    get 
    /** 2 */
    a(): 
    /** 6 */
    C;
    /** 8 */
    set 
    /** 9 */
    a(
    /** 11 */
    v: 
    /** 13 */
    C
    /** 14 */
    );
};
export type Q91_2 = {
    get a(): C;
    set a(// 11
    v: C);
};
export declare const Q93_0: {
    f: (...b: D[] /** 8 */) => number; /** 11 */
    g: (a?: C /** 20 */) => void; /** 23 */
} /** 24 */;
export declare const Q94_0: {
    a: number; /** 3 */
    b: number; /** 9 */
    v: {
        w: <T>(x: T) => T;
    }; /** 11 */
} /** 12 */;
export declare const Q94_1: {
    a: number;
    /** 4 */
    b: number;
    /** 10 */
    v: {
        w: <T>(x: T) => T;
    };
};
export declare const Q94_2: {
    a: number;
    b: number;
    v: {
        w: <T>(x: T) => T;
    };
};
export interface Q99_0 /** 1 *//** 1 */  extends /** 2 */ M /** 3 */. /** 4 */O2 /** 5 */. /** 6 */Z /** 7 */ {
}
export interface Q99_1
/** 1 */
 extends 
/** 2 */
M
    /** 3 */
    .
        /** 4 */
        O2
    /** 5 */
    .
        /** 6 */
        Z {
}
export interface Q99_2// 1
 extends /* 2 */ M
    .O2
    .Z {
}
declare /** 1 */ global /** 2 */ { /** 3 */
    type Q100_0 /** 5 */ = 1 /** 7 */; /** 8 */
}
declare global 
/** 1 */
{
    /** 2 */
    type Q100_1 = 
    /** 4 */
    1;
    /** 6 */
}
declare global {
    type Q100_2 = 1;
}
declare /** 1 */ global /** 2 */ { /** 3 */ }
declare global 
/** 1 */
{
    /** 2 */
}
declare global { }
export {};
