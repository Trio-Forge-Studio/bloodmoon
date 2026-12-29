export declare class Signal {
    static on(): void;
    off(): void;
    own(): {
        (name: string): void;
        (name: "level", at: number): void;
    };
}
export interface Signal {
    on(name: "level", at: number): void;
}
export interface Late {
    ["f"](n: number): void;
}
export declare class Late {
}
export declare const heard: {
    (name: string): void;
    (name: "level", at: number): void;
};
export declare namespace types {
    type Id = 1;
}
export declare namespace types {
    type Id = 2;
    export const id: Id;
    export const same: 2;
    export {};
}
