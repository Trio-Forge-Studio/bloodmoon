declare namespace A { // open
    // lead
    const x: number; // x
    const a /** an */: string /** ae */, // next
    b: number; /** bb */
    // tail
}
declare namespace B { /** open */
    const x: number;
    /** tail */
}
declare global /** g */ {
    const q /* q */: 1 /* q */;
}
type M1 = {
    [K in "a"]: K;
};
type M2 = {
    readonly [K in "a"]?: K /** k */;
};
type M3 = {
    // up
    -readonly [K /** kk */ in "a" /** ca */ as K /** ea */]-?: K /** kt */;
};
type I1 /** n */</** t */ T /** te */ extends string /** se */ = "a" /** de */> = T;
type F2 = </** T */ T>(// open
...a: T[] // rest
) => void;
type P3 = `a${ /** x */string /** y */}b`;
type P8 = keyof (string /** c */) /** d */[] /** e */;
interface J {
    a: string; // a
    (): void; // call
    b: number;
}
