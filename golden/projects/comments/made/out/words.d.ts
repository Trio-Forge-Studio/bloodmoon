// Comments beside every word and every mark of a declaration file.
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
export type Q0_0 = N /* 1 */.B /* 3 */;
export type Q0_1 = N.
// 2
B;
export type Q0_2 = N.
/** 2 */
B;
export type Q1_0 = B /* 1 */</* 2 */ C /* 3 */, /* 4 */ D /* 5 */> /* 6 */;
export type Q1_1 = B<
// 1
C
// 2
, 
// 3
D
// 4
>;
export type Q1_2 = B<
/** 1 */
C
/** 2 */
, 
/** 3 */
D
/** 4 */
>;
export type Q2_0 = C /* 1 */ extends D /* 3 */ ? E /* 5 */ : F;
export type Q2_1 = C extends 
// 1
D ? 
// 3
E : 
// 5
F;
export type Q2_2 = C extends 
/** 1 */
D ? 
/** 3 */
E : 
/** 5 */
F;
export type Q3_0 = C extends infer U /* 3 */ extends string /* 5 */ ? U : F;
export type Q3_1 = C extends 
// 1
infer 
// 2
U extends 
// 4
string ? 
// 6
U : F;
export type Q3_2 = C extends 
/** 1 */
infer 
/** 2 */
U extends 
/** 4 */
string ? 
/** 6 */
U : F;
export type Q4_0 = H /* 1 */["a" /* 3 */] /* 4 */;
export type Q4_1 = H[
// 1
"a"];
export type Q4_2 = H[
/** 1 */
"a"];
export type Q5_0 = C /* 1 */[] /* 3 */;
export type Q5_1 = C[];
export type Q5_2 = C[];
export type Q6_0 = typeof v /* 2 */;
export type Q6_1 = typeof 
// 1
v;
export type Q6_2 = typeof 
/** 1 */
v;
export type Q7_0 = typeof v /* 2 */.w /* 4 */</* 5 */ C /* 6 */>;
export type Q7_1 = typeof 
// 1
v.
// 3
w<
// 4
C
// 5
>;
export type Q7_2 = typeof 
/** 1 */
v.
/** 3 */
w<
/** 4 */
C
/** 5 */
>;
export type Q10_0 = `a${ /* 1 */C /* 2 */}b${ /* 3 */D /* 4 */}c` /* 5 */;
export type Q10_1 = `a${
// 1
C
// 2
}b${
// 3
D
// 4
}c`;
export type Q10_2 = `a${
/** 1 */
C
/** 2 */
}b${
/** 3 */
D
/** 4 */
}c`;
export type Q11_0 = [ /* 1 */
    a /* 2 */: /* 3 */ C /* 4 */, /* 5 */
    b /* 6 */? /* 7 */: /* 7 */ D /* 9 */, /* 10 */
    ... /* 11 */c /* 12 */: /* 13 */ E[] /* 14 */
];
export type Q11_1 = [
    // 1
    a
    // 2
    : 
    // 3
    C
    // 4
    ,
    // 5
    b
    // 6
    ?
    // 6
    : 
    // 8
    D
    // 9
    ,
    // 10
    ...
    // 11
    c
    // 12
    : 
    // 13
    E[]
    // 14
// 14
];
export type Q11_2 = [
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
export type Q12_0 = [ /* 1 */
    C /* 2 */? /* 3 */, /* 4 */
    ...D[] /* 6 */
];
export type Q12_1 = [
    // 1
    C?
    // 2
    ,
    // 3
    ...
    // 4
    D[]
    // 5
// 5
];
export type Q12_2 = [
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
export type Q13_0 = keyof C /* 2 */;
export type Q13_1 = keyof 
// 1
C;
export type Q13_2 = keyof 
/** 1 */
C;
export type Q14_0 = readonly C[] /* 2 */;
export type Q14_1 = readonly 
// 1
C[];
export type Q14_2 = readonly 
/** 1 */
C[];
export type Q16_0 = (C /* 2 */) /* 3 */[];
export type Q16_1 = (
// 1
C)[];
export type Q16_2 = (
/** 1 */
C)[];
export declare function Q17_0(x: unknown): x /* 2 */ is C /* 4 */;
export declare function Q17_1(x: unknown): 
// 1
x is 
// 2
C;
export declare function Q17_2(x: unknown): 
/** 1 */
x is 
/** 2 */
C;
export declare function Q18_0(x: unknown): asserts /* 2 */ x /* 3 */ is C /* 5 */;
export declare function Q18_1(x: unknown): 
// 1
asserts x is 
// 3
C;
export declare function Q18_2(x: unknown): 
/** 1 */
asserts x is 
/** 3 */
C;
export declare function Q19_0(x: unknown): asserts /* 2 */ x /* 3 */;
export declare function Q19_1(x: unknown): 
// 1
asserts x;
export declare function Q19_2(x: unknown): 
/** 1 */
asserts x;
export type Q20_0 = {
    [K /* 3 */ in C /* 5 */]: D /* 8 */;
};
export type Q20_1 = {
    [
    // 2
    K in 
    // 4
    C]: 
    // 7
    D;
};
export type Q20_2 = {
    [
    /** 2 */
    K in 
    /** 4 */
    C]: 
    /** 7 */
    D;
};
export type Q21_0 = {
    readonly /* 2 */ [K /* 4 */ in C /* 6 */ as D /* 8 */]? /* 10 */: E /* 12 */;
};
export type Q21_1 = {
    // 1
    readonly [
    // 3
    K in 
    // 5
    C as 
    // 7
    D]
    // 9
    ?: 
    // 11
    E;
};
export type Q21_2 = {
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
export type Q22_0 = {
    - /* 2 */readonly [K /* 5 */ in C /* 7 */]- /* 9 */?: E /* 12 */;
};
export type Q22_1 = {
    // 1
    -readonly [
    // 4
    K in 
    // 6
    C]
    // 8
    -?: 
    // 11
    E;
};
export type Q22_2 = {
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
export type Q23_0 = new (/* 3 */ a /* 4 */: C /* 6 */) => D /* 9 */;
export type Q23_1 = 
// 1
new (
// 3
a: 
// 5
C
// 6
) => 
// 8
D;
export type Q23_2 = 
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
export type Q24_0 = abstract /* 2 */ new ( /* 4 */) => D /* 7 */;
export type Q24_1 = 
// 1
abstract new (
// 4
) => 
// 6
D;
export type Q24_2 = 
/** 1 */
abstract new (
/** 4 */
) => 
/** 6 */
D;
export type Q25_0 = </* 2 */ T /* 3 */ extends C /* 5 */ = D /* 7 */>(/* 9 */ a /* 10 */? /* 11 */: C /* 13 */, /* 14 */ ... /* 15 */b /* 16 */: D[] /* 18 */) => D /* 21 */;
export type Q25_1 = 
// 1
<
// 2
T extends 
// 4
C = 
// 6
D
// 7
>(
// 9
a
// 10
?: 
// 12
C
// 13
, 
// 14
...
// 15
b: 
// 17
D[]
// 18
) => 
// 20
D;
export type Q25_2 = 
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
export type Q26_0 = -1 /* 2 */;
export type Q26_1 = -
// 1
1;
export type Q26_2 = -
/** 1 */
1;
export type Q27_0 = /* 2 */ C /* 3 */ | /* 4 */ D /* 5 */;
export type Q27_1 = 
// 1
// 2
C
// 3
 | 
// 4
D;
export type Q27_2 = 
/** 1 */
/** 2 */
C
/** 3 */
 | 
/** 4 */
D;
export type Q28_0 = /* 2 */ C /* 3 */ & /* 4 */ D /* 5 */;
export type Q28_1 = 
// 1
// 2
C
// 3
 & 
// 4
D;
export type Q28_2 = 
/** 1 */
/** 2 */
C
/** 3 */
 & 
/** 4 */
D;
export interface Q29_0 /* 2 */ {
    a /* 4 */? /* 5 */: C /* 7 */; /* 8 */
    b /* 9 */: D; /* 11 */
} /* 12 */
export interface Q29_1 {
    // 2
    a
    // 3
    ?: 
    // 5
    C;
    // 7
    b: 
    // 9
    D;
}
// 11
export interface Q29_2 {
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
export interface Q30_0 {
    readonly /* 2 */ a /* 3 */: C /* 5 */; /* 6 */
    m /* 7 */? /* 8 */( /* 9 */): D /* 12 */; /* 13 */
    n /* 14 */</* 15 */ T /* 16 */>(/* 18 */ x /* 19 */: T /* 21 */): D; /* 24 */
}
export interface Q30_1 {
    // 1
    readonly a: 
    // 3
    C;
    // 5
    m
    // 6
    ?(
    // 8
    ): 
    // 10
    D;
    // 12
    n<
    // 14
    T
    // 15
    >(
    // 17
    x: 
    // 19
    T
    // 20
    ): 
    // 22
    D;
}
export interface Q30_2 {
    /** 1 */
    readonly a: 
    /** 3 */
    C;
    /** 5 */
    m
    /** 6 */
    ?(
    /** 8 */
    ): 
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
export interface Q31_0 {
    [/* 2 */ k /* 3 */: string /* 5 */]: D /* 8 */; /* 9 */
    readonly /* 10 */ [/* 11 */ k /* 12 */: number /* 14 */]: D; /* 17 */
}
export interface Q31_1 {
    // 1
    [
        // 2
        k: 
        // 4
        string
        // 5
    ]: 
    // 7
    D;
    // 9
    readonly [
        // 10
        k: 
        // 12
        number
        // 13
    ]: 
    // 15
    D;
}
export interface Q31_2 {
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
export interface Q32_0 {
    (/* 2 */ x /* 3 */: C /* 5 */): D /* 8 */; /* 9 */
    new (/* 11 */ x /* 12 */? /* 13 */: C /* 15 */): D; /* 18 */
}
export interface Q32_1 {
    // 1
    (
    // 2
    x: 
    // 4
    C
    // 5
    ): 
    // 7
    D;
    // 9
    new (
    // 11
    x
    // 12
    ?: 
    // 14
    C
    // 15
    ): 
    // 17
    D;
}
export interface Q32_2 {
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
export interface Q33_0 {
    get /* 2 */ a /* 3 */( /* 4 */): C /* 7 */; /* 8 */
    set /* 9 */ a /* 10 */(/* 11 */ v /* 12 */: C /* 14 */); /* 16 */
}
export interface Q33_1 {
    // 1
    get 
    // 2
    a(
    // 4
    ): 
    // 6
    C;
    // 8
    set 
    // 9
    a(
    // 11
    v: 
    // 13
    C
    // 14
    );
}
export interface Q33_2 {
    /** 1 */
    get 
    /** 2 */
    a(
    /** 4 */
    ): 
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
export interface Q34_0 /* 1 */</* 2 */ T /* 3 */ extends C /* 5 */>/* 6 */  extends /* 7 */ B /* 8 */</* 9 */ C /* 10 */, /* 11 */ D /* 12 */> /* 13 */, /* 14 */ H /* 15 */ {
}
export interface Q34_1<
// 2
T extends 
// 4
C
// 5
>
// 6
 extends 
// 7
B<
// 9
C
// 10
, 
// 11
D
// 12
>
// 13
, 
// 14
H {
}
export interface Q34_2<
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
export interface Q35_0 extends /* 1 */ M /* 2 */. /* 3 */I /* 4 */, /* 5 */ M /* 6 */. /* 7 */J /* 8 */</* 9 */ C /* 10 */> /* 11 */ {
}
export interface Q35_1 extends 
// 1
M
    // 2
    .
        // 3
        I
// 4
, 
// 5
M
    // 6
    .
        // 7
        J<
// 9
C
// 10
> {
}
export interface Q35_2 extends 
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
export type Q36_0 /* 2 */</* 3 */ T /* 4 */> = T /* 7 */;
export type Q36_1<
// 2
T
// 3
> = 
// 5
T;
export type Q36_2<
/** 2 */
T
/** 3 */
> = 
/** 5 */
T;
export declare /* 1 */ function Q37_0 /* 3 */</* 4 */ T /* 5 */>(/* 7 */ a /* 8 */: T /* 10 */, /* 11 */ b /* 12 */? /* 13 */: C /* 15 */, /* 16 */ ... /* 17 */c /* 18 */: D[] /* 20 */): T /* 23 */;
export declare function 
// 1
Q37_1<
// 3
T
// 4
>(
// 6
a: 
// 8
T
// 9
, 
// 10
b
// 11
?: 
// 13
C
// 14
, 
// 15
...
// 16
c: 
// 18
D[]
// 19
): 
// 21
T;
export declare function 
/** 1 */
Q37_2<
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
export declare /* 1 */ const /* 2 */ Q38_0 /* 3 */: C /* 5 */;
export declare const 
// 1
Q38_1: 
// 3
C;
export declare const 
/** 1 */
Q38_2: 
/** 3 */
C;
export declare /* 1 */ let /* 2 */ Q39_0 /* 3 */: C /* 5 */, /* 6 */ Q39_0b /* 7 */: D /* 9 */;
export declare let 
// 1
Q39_1: 
// 3
C
// 4
, 
// 5
Q39_1b: 
// 7
D;
export declare let 
/** 1 */
Q39_2: 
/** 3 */
C
/** 4 */
, 
/** 5 */
Q39_2b: 
/** 7 */
D;
export declare /* 1 */ class /* 2 */ Q40_0 /* 3 */</* 4 */ T /* 5 */>/* 6 */  extends /* 7 */ K /* 8 */</* 9 */ C /* 10 */> /* 11 *//* 11 */  implements /* 12 */ H /* 13 */, /* 14 */ I2 /* 15 */ {
    a /* 17 */: string /* 19 */; /* 20 */
    i /* 21 */: T /* 23 */; /* 24 */
}
export declare class 
// 1
Q40_1<
// 3
T
// 4
>
// 5
 extends 
// 6
K<
// 8
C
// 9
>
// 10
 implements 
// 11
H
// 12
, 
// 13
I2 {
    // 15
    a: 
    // 17
    string;
    // 19
    i: 
    // 21
    T;
}
export declare class 
/** 1 */
Q40_2<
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
export declare /* 1 */ abstract /* 2 */ class /* 3 */ Q41_0 /* 4 */ {
    readonly /* 6 */ a /* 7 */? /* 8 */: C /* 10 */; /* 11 */
    static /* 12 */ b /* 13 */: D /* 15 */; /* 16 */
    protected /* 17 */ abstract /* 18 */ c /* 19 */: D /* 21 */; /* 22 */
    private /* 23 */ d /* 24 */; /* 25 */
    m /* 26 */? /* 27 */(/* 28 */ a /* 29 */: C /* 31 */): D /* 34 */; /* 35 */
    constructor(/* 37 */ a /* 38 */: C /* 40 */); /* 42 */
    get /* 43 */ g /* 44 */( /* 45 */): C /* 48 */; /* 49 */
    set /* 50 */ g /* 51 */(/* 52 */ v /* 53 */: C /* 55 */); /* 57 */
}
export declare abstract class 
// 1
Q41_1 {
    // 3
    readonly a
    // 4
    ?: 
    // 6
    C;
    // 8
    static 
    // 9
    b: 
    // 11
    D;
    // 13
    protected abstract c: 
    // 15
    D;
    // 17
    private d;
    // 19
    m
    // 20
    ?(
    // 22
    a: 
    // 24
    C
    // 25
    ): 
    // 27
    D;
    // 29
    constructor(
    // 31
    a: 
    // 33
    C
    // 34
    );
    // 36
    get 
    // 37
    g(
    // 39
    ): 
    // 41
    C;
    // 43
    set 
    // 44
    g(
    // 46
    v: 
    // 48
    C
    // 49
    );
}
export declare abstract class 
/** 1 */
Q41_2 {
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
    g(
    /** 39 */
    ): 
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
export declare /* 1 */ enum Q42_0 /* 3 */ {
    a /* 5 */,/* 6 */
    b /* 7 */ = /* 8 */ 2 /* 9 */,/* 10 */
    c /* 11 */
}
export declare enum 
// 1
Q42_1 {
    // 3
    a
    // 4
    ,
    // 5
    b 
    // 6
    = 
    // 7
    2
    // 8
    ,
    // 9
    c
    // 10
}
export declare enum 
/** 1 */
Q42_2 {
    /** 3 */
    a
    /** 4 */
    ,
    /** 5 */
    b 
    /** 6 */
    = 
    /** 7 */
    2
    /** 8 */
    ,
    /** 9 */
    c
    /** 10 */
}
export declare /* 1 */ const /* 2 */ enum Q43_0 /* 4 */ {
    a /* 6 */ = /* 7 */ 1 /* 8 */
}
export declare const enum 
// 2
Q43_1 {
    // 4
    a 
    // 5
    = 
    // 6
    1
    // 7
}
export declare const enum 
/** 2 */
Q43_2 {
    /** 4 */
    a 
    /** 5 */
    = 
    /** 6 */
    1
    /** 7 */
}
export declare /* 1 */ namespace Q44_0 /* 3 */ { /* 4 */
    type T /* 6 */ = C /* 8 */; /* 9 */
}
export declare namespace Q44_1 
// 1
{
    // 2
    type T = 
    // 4
    C;
    // 6
}
export declare namespace Q44_2 
/** 1 */
{
    /** 2 */
    type T = 
    /** 4 */
    C;
    /** 6 */
}
export declare /* 1 */ namespace Q45_0 /* 3 */.B2 /* 5 */ { /* 6 */
    const /* 7 */ x /* 8 */: C /* 10 */; /* 11 */
}
export declare namespace Q45_1.
// 2
B2 
// 3
{
    // 4
    const 
    // 5
    x: 
    // 7
    C;
    // 9
}
export declare namespace Q45_2.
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
export type Q46_0 = {
    a /* 2 */: C /* 4 */; /* 5 */
    b /* 6 */: D; /* 8 */
};
export type Q46_1 = {
    // 1
    a: 
    // 3
    C;
    // 5
    b: 
    // 7
    D;
};
export type Q46_2 = {
    /** 1 */
    a: 
    /** 3 */
    C;
    /** 5 */
    b: 
    /** 7 */
    D;
};
export type Q47_0 = {
    [M /* 3 */. /* 4 */s /* 5 */] /* 6 */: C; /* 8 */
};
export type Q47_1 = {
    // 1
    [
    // 2
    M
        // 3
        .
            // 4
            s]: 
    // 7
    C;
};
export type Q47_2 = {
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
export type Q48_0 = B<{
    a /* 2 */: C; /* 4 */
} /* 5 */, /* 6 */ D>;
export type Q48_1 = B<{
    // 1
    a: 
    // 3
    C;
}
// 5
, 
// 6
D>;
export type Q48_2 = B<{
    /** 1 */
    a: 
    /** 3 */
    C;
}
/** 5 */
, 
/** 6 */
D>;
export type Q49_0 = M /* 1 */.O /* 3 */.P /* 5 */;
export type Q49_1 = M.
// 2
O.
// 4
P;
export type Q49_2 = M.
/** 2 */
O.
/** 4 */
P;
export type Q50_0 = M /* 1 */.J /* 3 */</* 4 */ C /* 5 */> /* 6 */;
export type Q50_1 = M.
// 2
J<
// 3
C
// 4
>;
export type Q50_2 = M.
/** 2 */
J<
/** 3 */
C
/** 4 */
>;
export type Q51_0 = typeof M /* 2 */.O /* 4 */.q /* 6 */;
export type Q51_1 = typeof 
// 1
M.
// 3
O.
// 5
q;
export type Q51_2 = typeof 
/** 1 */
M.
/** 3 */
O.
/** 5 */
q;
export enum Q57_0 /* 2 */ {
    a /* 4 */,/* 5 */
    b /* 6 */ = /* 7 */ 2 /* 8 */,/* 9 */
    c /* 10 */
}
export enum 
// 1
Q57_1 {
    // 3
    a
    // 4
    ,
    // 5
    b 
    // 6
    = 
    // 7
    2
    // 8
    ,
    // 9
    c
    // 10
}
export enum 
/** 1 */
Q57_2 {
    /** 3 */
    a
    /** 4 */
    ,
    /** 5 */
    b 
    /** 6 */
    = 
    /** 7 */
    2
    /** 8 */
    ,
    /** 9 */
    c
    /** 10 */
}
export const /* 1 */ Q58_0 /* 2 */ = /* 3 */ 1 /* 4 */;
export const 
// 1
Q58_1 
// 2
= 
// 3
1;
export const 
/** 1 */
Q58_2 
/** 2 */
= 
/** 3 */
1;
export const Q59_0 /* 1 */ = /* 2 */ -1 /* 4 */;
export const Q59_1 
// 1
= 
// 2
-
// 3
1;
export const Q59_2 
/** 1 */
= 
/** 2 */
-
/** 3 */
1;
export interface Q61_0 /* 1 *//* 1 */  extends /* 2 */ H /* 3 */ {
}
export interface Q61_1
// 1
 extends 
// 2
H {
}
export interface Q61_2
/** 1 */
 extends 
/** 2 */
H {
}
export class Q62_0 /* 1 *//* 1 */  extends /* 2 */ K /* 3 */</* 4 */ C /* 5 */> /* 6 */ {
}
export class Q62_1
// 1
 extends 
// 2
K<
// 4
C
// 5
> {
}
export class Q62_2
/** 1 */
 extends 
/** 2 */
K<
/** 4 */
C
/** 5 */
> {
}
export declare class Q64_0 {
    m /* 1 */? /* 2 */(/* 3 */ ... /* 4 */a /* 5 */: C[] /* 7 */): D /* 10 */; /* 11 */
    get /* 12 */ g /* 13 */(): C /* 16 */; /* 17 */
    static /* 18 */ set /* 19 */ h /* 20 */(/* 21 */ v /* 22 */: C /* 24 */); /* 26 */
}
export declare class Q64_1 {
    m
    // 1
    ?(
    // 3
    ...
    // 4
    a: 
    // 6
    C[]
    // 7
    ): 
    // 9
    D;
    // 11
    get 
    // 12
    g(): 
    // 15
    C;
    // 17
    static 
    // 18
    set 
    // 19
    h(
    // 21
    v: 
    // 23
    C
    // 24
    );
}
export declare class Q64_2 {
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
export type Q69_0 = {
    readonly /* 2 */ a /* 3 */? /* 4 */: C /* 6 */; /* 7 */
    m /* 8 */? /* 9 */(/* 10 */ a /* 11 */? /* 12 */: C /* 14 */): D; /* 17 */
};
export type Q69_1 = {
    // 1
    readonly a
    // 2
    ?: 
    // 4
    C;
    // 6
    m
    // 7
    ?(
    // 9
    a
    // 10
    ?: 
    // 12
    C
    // 13
    ): 
    // 15
    D;
};
export type Q69_2 = {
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
export import /* 1 */ Q70_0 /* 2 */ = /* 3 */ M /* 4 */.O /* 6 */;
export import 
// 1
Q70_1 
// 2
= 
// 3
M.
// 5
O;
export import 
/** 1 */
Q70_2 
/** 2 */
= 
/** 3 */
M.
/** 5 */
O;
export declare const Q71_0: unique symbol /* 2 */;
export declare const Q71_1: unique 
// 1
symbol;
export declare const Q71_2: unique 
/** 1 */
symbol;
export declare enum Q72_0 {
    "a" /* 2 */ = /* 3 */ 1 /* 4 */,/* 5 */
    b /* 6 */ = /* 7 */ -2 /* 9 */,/* 10 */
    c /* 11 */ = /* 12 */ a /* 13 */
}
export declare enum Q72_1 {
    // 1
    "a" 
    // 2
    = 
    // 3
    1
    // 4
    ,
    // 5
    b 
    // 6
    = 
    // 7
    -
    // 8
    2
    // 9
    ,
    // 10
    c 
    // 11
    = 
    // 12
    a
    // 13
}
export declare enum Q72_2 {
    /** 1 */
    "a" 
    /** 2 */
    = 
    /** 3 */
    1
    /** 4 */
    ,
    /** 5 */
    b 
    /** 6 */
    = 
    /** 7 */
    -
    /** 8 */
    2
    /** 9 */
    ,
    /** 10 */
    c 
    /** 11 */
    = 
    /** 12 */
    a
    /** 13 */
}
export declare namespace Q73_0 { /* 1 */ } /* 2 */
export declare namespace Q73_1 {
    // 1
}
// 2
export declare namespace Q73_2 {
    /** 1 */
}
/** 2 */
export interface Q74_0</* 1 */ in /* 2 */ out /* 3 */ T /* 4 */> {
    a: T;
}
export interface Q74_1<
// 1
in out T
// 2
> {
    a: T;
}
export interface Q74_2<
/** 1 */
in out T
/** 2 */
> {
    a: T;
}
export type Q77_0 = [ /* 1 */
] /* 2 */;
export type Q77_1 = [
// 1
];
export type Q77_2 = [
/** 1 */
];
export type Q78_0 = {} /* 2 */;
export type Q78_1 = {};
export type Q78_2 = {};
export type Q79_0 = B</* 1 */ {
    readonly /* 3 */ [/* 4 */ k /* 5 */: string /* 7 */]: D; /* 10 */
} /* 11 */, /* 12 */ D /* 13 */>;
export type Q79_1 = B<
// 1
{
    // 2
    readonly [
        // 3
        k: 
        // 5
        string
        // 6
    ]: 
    // 8
    D;
}
// 10
, 
// 11
D
// 12
>;
export type Q79_2 = B<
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
export declare function Q80_0(/* 1 */ { /* 2 */ a /* 3 */ } /* 4 */: {
    a /* 7 */: C; /* 9 */
} /* 10 */, /* 11 */ [/* 12 */ b /* 13 */] /* 14 */: [ /* 16 */
    D /* 17 */
] /* 18 */): void /* 21 */;
export declare function Q80_1(
// 1
{ 
// 2
a
// 3
 }: 
// 5
{
    // 6
    a: 
    // 8
    C;
}
// 10
, 
// 11
[
// 12
b
// 13
]: 
// 15
[
    // 16
    D
    // 17
// 17
]
// 18
): 
// 20
void;
export declare function Q80_2(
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
export declare function Q81_0(/* 1 */ this /* 2 */: C /* 4 */, /* 5 */ a /* 6 */: D /* 8 */): asserts /* 12 */ a /* 13 */ is "a" /* 15 */;
export declare function Q81_1(
// 1
this: 
// 3
C
// 4
, 
// 5
a: 
// 7
D
// 8
): 
// 11
asserts a is 
// 13
"a";
export declare function Q81_2(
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
export /* 1 */ type /* 2 */ { /* 3 */ C /* 4 */ as /* 5 */ Q83_0 /* 6 */ } /* 7 */;
export 
// 1
type 
// 2
{ 
// 3
C 
// 4
as 
// 5
Q83_1
// 6
 };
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
Q83_2
/** 6 */
 };
export /* 1 */ import /* 2 */ Q84_0 /* 3 */ = /* 4 */ M /* 5 */.O /* 7 */;
export 
// 1
import 
// 2
Q84_1 
// 3
= 
// 4
M.
// 6
O;
export 
/** 1 */
import 
/** 2 */
Q84_2 
/** 3 */
= 
/** 4 */
M.
/** 6 */
O;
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
    static /* 2 */ readonly /* 3 */ a /* 4 */ = /* 5 */ 1 /* 6 */; /* 7 */
    static /* 8 */ [/* 9 */ k /* 10 */: string /* 12 */]: unknown /* 15 */; /* 16 */
}
export declare class Q89_1 {
    // 1
    static 
    // 2
    readonly a 
    // 3
    = 
    // 4
    1;
    // 6
    static [
        // 8
        k: 
        // 10
        string
        // 11
    ]: 
    // 13
    unknown;
}
export declare class Q89_2 {
    /** 1 */
    static 
    /** 2 */
    readonly a 
    /** 3 */
    = 
    /** 4 */
    1;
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
export declare function Q90_0(... /* 1 */[/* 2 */ a /* 3 */, /* 4 */ b /* 5 */] /* 6 */: [
    C,
    D
]): {
    (/* 9 */ a /* 10 */: C /* 12 */): D /* 15 */; /* 16 */
    q /* 17 */: 1; /* 19 */
} /* 20 */;
export declare function Q90_1(...
// 1
[
// 2
a
// 3
, 
// 4
b
// 5
]: 
// 7
[
    C,
    D
]): {
    // 8
    (
    // 9
    a: 
    // 11
    C
    // 12
    ): 
    // 14
    D;
    // 16
    q: 
    // 18
    1;
};
export declare function Q90_2(...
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
export type Q91_0 = {
    get /* 2 */ a /* 3 */( /* 4 */): C /* 7 */; /* 8 */
    set /* 9 */ a /* 10 */(/* 11 */ v /* 12 */: C /* 14 */); /* 16 */
};
export type Q91_1 = {
    // 1
    get 
    // 2
    a(
    // 4
    ): 
    // 6
    C;
    // 8
    set 
    // 9
    a(
    // 11
    v: 
    // 13
    C
    // 14
    );
};
export type Q91_2 = {
    /** 1 */
    get 
    /** 2 */
    a(
    /** 4 */
    ): 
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
export type Q92_0 = (/* 1 */ { /* 2 */ a /* 3 */: q /* 5 */, /* 6 */ ... /* 7 */r /* 8 */ } /* 9 */: {
    a /* 12 */: C; /* 14 */
} /* 15 */) => void /* 18 */;
export type Q92_1 = (
// 1
{ 
// 2
a: 
// 4
q
// 5
, 
// 6
...
// 7
r
// 8
 }: 
// 10
{
    // 11
    a: 
    // 13
    C;
}
// 15
) => 
// 17
void;
export type Q92_2 = (
/** 1 */
{ 
/** 2 */
a: 
/** 4 */
q
/** 5 */
, 
/** 6 */
...
/** 7 */
r
/** 8 */
 }: 
/** 10 */
{
    /** 11 */
    a: 
    /** 13 */
    C;
}
/** 15 */
) => 
/** 17 */
void;
export interface Q99_0 /* 1 *//* 1 */  extends /* 2 */ M /* 3 */. /* 4 */O2 /* 5 */. /* 6 */Z /* 7 */ {
}
export interface Q99_1
// 1
 extends 
// 2
M
    // 3
    .
        // 4
        O2
    // 5
    .
        // 6
        Z {
}
export interface Q99_2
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
declare /* 1 */ global /* 2 */ { /* 3 */
    type Q100_0 /* 5 */ = 1 /* 7 */; /* 8 */
}
declare global 
// 1
{
    // 2
    type Q100_1 = 
    // 4
    1;
    // 6
}
declare global 
/** 1 */
{
    /** 2 */
    type Q100_2 = 
    /** 4 */
    1;
    /** 6 */
}
declare /* 1 */ global /* 2 */ { /* 3 */ }
declare global 
// 1
{
    // 2
}
declare global 
/** 1 */
{
    /** 2 */
}
export {};
