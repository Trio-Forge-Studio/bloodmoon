export declare const n1: {
    a: "\0";
    b: "\x001";
    c: "\u0001";
    d: 3;
    e: 15;
    f: 1e+21;
    g: 1e-7;
    h: 10n;
    i: 0x1fn;
    j: -5n;
    k: 0.1;
    l: 10.5;
    m: 9007199254740992;
    n: -18;
    o: 0.5;
    p: 1000n;
};
export declare const n2: (a: "xA", b?: 16) => "\u00E9";
export declare function n3(a: 'x\x41', b: 0x10): 'é';
export type N4 = {
    a: 'x\x41';
    b: 0x10;
    c: 'é';
};
export declare const n5: 'x\x41' | 0x10;
export declare class N6 {
    a: 'x\x41' | 0x10;
    m(): {
        q: "xA" | 16;
    };
}
export declare const n7: {
    l: "\uD83D\uDE00";
    m: "ab";
    n: "\"";
    o: "'";
    p: "";
    q: "";
    v: `\n`;
    w: "\v\b\f";
    x: "\u2028\u0085";
    y: "${";
    z: "`";
    k: `x${"a" | "b"}y${16}`;
};
export declare const n8 = -16;
export declare const n9 = 16;
export declare const n10: {
    readonly a: -16;
    readonly b: "A";
};
export declare const n11: string;
export declare const n12 = "\0";
