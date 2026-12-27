declare function made(): {
    n: number;
};
interface Rec {
    n: number;
}
export declare namespace N.M {
    export function f({ n }?: {
        n: number;
    }): number;
    export const g: typeof made;
    export class K {
        r?: Rec;
        k: Own;
    }
    class Own {
        a: number;
    }
    export {};
}
export declare namespace P.Q.R {
    const x = 1;
    type T = Rec;
    const z: T;
}
declare namespace Hidden.Deep {
    class C {
        c: number;
    }
}
export declare const c: Hidden.Deep.C;
export declare namespace P.Q {
    const again = 1;
    const c2: Hidden.Deep.C;
}
export {};
