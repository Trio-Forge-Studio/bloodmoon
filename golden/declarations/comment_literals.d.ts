export declare const a: () => 
/** before the value */
1;
export declare const b: () => 1 /** behind the value */;
export declare const c: () => -1;
export declare const d: () => -
/** inside, on its own line */
1;
export declare const e: -1 /** behind */;
export declare let f: "x" /** behind the text */, g: true /** behind true */;
export declare const h: 
/** before the text */
"h" /** behind it */;
export declare class A {
    readonly a: 
    /** before a */
    1 /** behind a */;
    static readonly b: 
    /** before b */
    -
    /** inside b */
    1 /** behind b */;
    readonly c = -1;
    d: "x" /** behind d */;
    readonly e: 
    /** before e */
    1 /** behind e */;
}
export declare function j(a?: 
/** before the value of a */
1 /** behind it */, b?: 2 /** behind b */): -1 /** behind the answer */;
