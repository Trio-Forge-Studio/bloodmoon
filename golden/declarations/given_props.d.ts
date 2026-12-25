/** What it does. */
export declare function area(w: number, h: number): number;
export declare namespace area {
    var scale: number;
    var describe: (unit: string) => string;
    var plain: number;
    var list: (string | number)[];
    var table: {
        /** Of a member. */
        a: number;
        b(x: number): number;
    };
}
export declare function words(): void;
export declare namespace words {
    var _a: number;
    export var of: number;
    var _b: string;
    var _c: boolean;
    export var undefined: number;
    var _d: number;
    var _e: number;
    var _f: number;
    var _g: number;
    var _h: number;
    var _j: number;
    export var type: number;
    export { _a as class, _b as static, _c as let, _d as enum, _e as typeof, _f as this, _g as null, _h as public, _j as new };
}
export declare function over(a: string): string;
export declare function over(a: number): number;
export declare namespace over {
    var x: 2 | 1;
}
declare function hidden(): number;
declare namespace hidden {
    var y: number;
}
interface Needed {
    a: number;
}
export declare function generic<T>(x: T): T;
export declare namespace generic {
    var last: number;
    var needs: Needed;
    var other: typeof over;
    var self: typeof generic;
    var plain: typeof apart;
    var makes: () => Map<string, Needed>;
    var takes: (this: void, x?: number, ...rest: string[]) => number | undefined;
}
declare function apart(): void;
export declare function onlyQuoted(): void;
export declare namespace onlyQuoted { }
export declare const View: {
    (p: {
        a: number;
    }): number;
    /** Kept. */
    defaultProps: {
        label: string;
    };
    displayName: string;
    draw(x: number): number;
    "q r": number;
    'single one': number;
    double: number;
    1: number;
    class: number;
};
export declare const later: {
    <T>(x: T): Promise<T>;
    count: number;
};
export declare const keys: keyof typeof area;
export declare const both: {
    View: {
        (p: {
            a: number;
        }): number;
        /** Kept. */
        defaultProps: {
            label: string;
        };
        displayName: string;
        draw(x: number): number;
        "q r": number;
        'single one': number;
        double: number;
        1: number;
        class: number;
    };
    area: typeof area;
    hidden: typeof hidden;
    apart: typeof apart;
};
export declare function makes(): {
    inner: {
        (): number;
        held: number;
    };
    named: {
        (): void;
        held: number;
    };
};
export declare namespace Space {
    export function inside(): void;
    export namespace inside {
        var count: number;
    }
    export const arrow: {
        (): number;
        deep: {
            value: number;
        };
    };
    function own(): void;
    namespace own {
        var x: number;
    }
    export const of: typeof own;
    export {};
}
declare function ambient(): void;
declare namespace ambient {
    var x: number;
}
export { hidden as shown, ambient };
declare function whole(): number;
declare namespace whole {
    var z: number;
}
export default whole;
