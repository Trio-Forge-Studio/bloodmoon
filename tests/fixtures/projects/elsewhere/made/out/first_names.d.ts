declare class A1 {
    a: number;
}
declare class A2 {
    a: number;
}
declare class A3 {
    a: number;
}
export { A1 as default, A1, A1 as B1 };
export { A2 as B2, A2 };
export { A2 as C2 };
export { A3 };
export { A3 as B3 };
export declare class A5 {
    a: number;
}
export { A5 as B5 };
export { A6 as B6 };
export declare class A6 {
    a: number;
}
export { f7 as g7 };
export declare namespace f7 {
    class Q {
        q: number;
    }
}
export { one as two };
export declare function one(): number;
export declare const all: {
    a: A1;
    b: A2;
    c: A3;
    e: A5;
    f: A6;
    g: f7.Q;
    h: typeof A1;
    i: typeof A2;
    j: typeof f7.Q;
    k: typeof one;
};
