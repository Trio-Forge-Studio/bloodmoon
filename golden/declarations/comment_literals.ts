// Comments around the literals that declarations repeat.
export const a =
/** own line */
() =>
/** before the value */
1 as const;
export const b = () => 1 /** behind the value */ as const;
export const c = () => - /** inside */ 1 as const;
export const d = () => -
/** inside, on its own line */
1 as const;
export const e = -1 /** behind */ as const;
export let f = "x" /** behind the text */ as const, g = /** no */ true /** behind true */ as const;
export const h = <const>
/** before the text */
"h" /** behind it */;
export class A {
    readonly a =
    /** before a */
    1 /** behind a */ as const;
    static readonly b =
    /** before b */
    -
    /** inside b */
    1 /** behind b */ as const;
    readonly c = - /** no */ 1 /** behind c */;
    d = "x" /** behind d */ as const;
    readonly e = <const>
    /** before e */
    1 /** behind e */;
}
export function j(a =
/** before the value of a */
1 /** behind it */ as const, b = + /** no */ 2 /** behind b */ as const) {
    return -1 /** behind the answer */ as const;
}
