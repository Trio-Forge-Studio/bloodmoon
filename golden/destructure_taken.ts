// What patterns take: cases that TypeScript's own tests led to, each in a block of its own.

export function targets(o: { x: number; y: number }, b: number[], an: any, tn: [number, string] | null[], rec: { p: [number | undefined, string | undefined]; q?: string }) {
    {
        let x;
        [x] = b;
    }
    {
        let x;
        [x, ] = b;
    }
    {
        let x;
        [...x] = b;
    }
    {
        let x, y;
        [x = 1, y = 2] = b;
    }
    {
        let x;
        let y: number;
        [[x], y] = [b, 1];
    }
    {
        let x, y;
        ({ x, y } = o);
    }
    {
        let x: { [k: string]: any };
        ({ ...x } = o);
    }
    {
        let x;
        ({ a: { ...x } } = { a: o });
    }
    {
        let x;
        for ({ ...x } of [o]) print(1);
    }
    {
        let x, y;
        for ([x, y] of [b]) print(1);
    }
}

export function parts(o: { x: number; y: number }, b: number[], an: any, tn: [number, string] | null[], rec: { p: [number | undefined, string | undefined]; q?: string }) {
    {
        if (tn[0] && tn[1]) { let c0 = tn[0]; let c1 = tn[1]; [c0, c1] = tn; }
    }
    {
        if (tn[0]) { let c0: number; [c0] = tn; }
    }
    {
        if (tn[1]) { let c0: string; [, c0] = tn; }
    }
    {
        if (rec.p[0]) { let c0: number; [c0] = rec.p; }
    }
    {
        if (rec.p[0]) { let c0: number; ({ p: [c0] } = rec); }
    }
    {
        if (rec.q) { let c0: string; ({ q: c0 } = rec); }
    }
    {
        if (rec.p[0]) { let c0: number; ({ p: { 0: c0 } } = rec); }
    }
    {
        if (rec.p[0]) { let c0: number; ({ 0: c0 } = rec.p); }
    }
    {
        let t = [1, undefined] as [number | undefined, number | undefined];
        if (t[0]) { let c0: number; [c0] = t; }
    }
    {
        type F = ({ a: b }: any) => typeof b;
    }
    {
        function f(...[a]: string) {}
    }
    {
        function f(...[a]: string[]) {}
    }
    {
        let { a: { m } = { m: "x" } }: { a?: { m: "x" | "y" } } = {};
    }
    {
        function f([{ a = 1 } = {}]: [{ a?: number }?]) {}
    }
}

type T2 = [boolean] | [string, number];
type T4 = [boolean] | [string, ...number[]];
class P { private p = 1; protected q = [{ a: 1 }]; readonly r = 2; public s = 3 }

export function keys(t2: T2, t4: T4, u2: [boolean] | [string, number], kp: "p", o: { x: number; y: number }, ab: { a?: number; b?: string }, str: string) {
    {
        const fn2 = ({ headers = {} }) => { };
        fn2({ headers: { foo: 1 } });
    }
    {
        function fn2({ headers = {} }) { } fn2({ headers: { foo: 1 } });
    }
    {
        const fn2 = (headers = {}) => { };
        fn2({ foo: 1 });
    }
    {
        const fn2 = ([headers = {}]) => { };
        fn2([{ foo: 1 }]);
    }
    {
        const fn2 = ({ h: { k = {} } }) => { };
        fn2({ h: { k: { foo: 1 } } });
    }
    {
        const fn2 = ({ headers = {} } = {}) => { };
        fn2({ headers: { foo: 1 } });
    }
    {
        const fn2 = ({ headers = {} }: { headers?: {} }) => { };
        fn2({ headers: { foo: 1 } });
    }
    {
        class Q { m({ headers = {} }) { } } new Q().m({ headers: { foo: 1 } });
    }
    {
        const q = { m({ headers = {} }) { } };
        q.m({ headers: { foo: 1 } });
    }
    {
        let h = {};
        h = { foo: 1 };
    }
    {
        let { hh = {} } = {} as { hh?: {} };
        hh = { foo: 1 };
    }
    {
        const { ["s"]: p1 } = new P();
    }
    {
        new P()["p"];
        new P()[kp];
    }
    {
        let x: number | undefined;
        ({ x = undefined } = ab as { x?: number });
    }
    {
        let [a, b, c] = t4;
    }
    {
        let [a, b, c, d] = t4;
    }
    {
        let [a, b, c = 1] = t2;
    }
    {
        let a: string | boolean, b: number | undefined, c: number | undefined;
        [a, b, c] = t4;
    }
    {
        const { 1: c } = t2;
    }
    {
        const { 2: c } = t4;
    }
    {
        const c = t4[2];
    }
    {
        let { x, ...r } = { x: 1, [str]: 1 };
    }
    {
        let a: 0 | 1 | 2 = 1;
        const { [a]: b } = [9, 7, 5] as const;
        const bb: 7 = b;
    }
    {
        let a: 0 | 1 | 2 = 1;
        const { q: { [a]: b } = [9, 7, 5] as const } = {} as { q?: [9, 7, 5] };
        const bb: 7 = b;
    }
    {
        let a: 0 | 1 | 2 = 1;
        const { q: { [a]: b } } = { q: [9, 7, 5] as const };
        const bb: 7 = b;
    }
}

export function defaults(ab: { a?: number; b?: string }, ax: { x?: number; y?: string }, nu: { x?: number | null }, str: string, o: { x: number; y: number }) {
    {
        let x: number | undefined;
        ({ x = undefined } = ax);
    }
    {
        let x: number | undefined;
        let z: number;
        ({ x = undefined, z } = {} as { x?: number; z: number });
    }
    {
        let x: number | undefined;
        ({ x = (undefined) } = ax);
    }
    {
        let x: number | undefined;
        ({ x = undefined as undefined } = ax);
    }
    {
        let x = 0;
        const k = 2;
        ({ x = k } = ax);
    }
    {
        let x: number;
        for ({ x = undefined! } of [ax]) print(x);
    }
    {
        let x: () => void;
        const f = () => 1;
        ({ x = f } = {} as { x?: () => void });
    }
    {
        let x: typeof print;
        ({ x = print } = {} as { x?: typeof print });
    }
    {
        let x: number | null;
        ({ x: x = 1 } = nu);
    }
    {
        let x: number;
        ({ x = undefined as never } = ax);
    }
    {
        function f<T extends { x: number; m(): void }>(t: T) { const { ...r } = t; r.m(); }
    }
    {
        function f({ k = {} }) {} f({ k: 1 });
        f({ k: "a" });
        f({ k: { a: 1 } });
        f({});
    }
    {
        let s = 1;
        [{ s = 5 }] = [{ s: 1 }];
    }
    {
        type T = ([boolean] | [string, ...number[]])[3];
    }
    {
        type A = [boolean] | [string, number];
        type B<K extends 0 | 1> = A[K];
    }
    {
        type A = [boolean] | { 2: string };
        type B = A[2];
    }
}
