declare const buttons: readonly ["left", "right"];
export declare const isButton: (value: unknown) => value is (typeof buttons)[number];
export declare const isButton2: (value: unknown) => value is (typeof buttons)[number];
export declare const first: () => (typeof buttons)[0];
export declare const second: () => (typeof buttons)[1];
export declare function pick(at: typeof buttons[number], other: (typeof buttons)[number]): (typeof buttons)[number];
export type Button = typeof buttons[number];
export type Button2 = (typeof buttons)[number];
export declare const lists: (list: (typeof buttons)[number][], more: Array<(typeof buttons)[0]>) => (typeof buttons)[0][];
export declare const all: (list: (typeof buttons)[]) => (typeof buttons)[];
export type All = typeof buttons[];
export declare class Pad {
    at: typeof buttons[number];
    isAt(value: unknown): value is typeof buttons[number];
    static make: (at: (typeof buttons)[number]) => {
        at: (typeof buttons)[number];
    };
}
export declare const nested: {
    is: (value: unknown) => value is (typeof buttons)[number];
};
export declare let made: (value: unknown) => value is (typeof buttons)[number];
export {};
