interface Thing {
    kind: string;
}
interface Door extends Thing {
    open: boolean;
    inside: Content;
}
type Part = Thing | string | number;
type Content = Part | Door | boolean | undefined;
type Only = Thing | Door;
export declare const either: () => Content;
export declare const chosen: () => Content;
export declare const list: Content[];
export declare const rest: () => Content;
export declare const inside: () => Content;
export declare const one: Only;
export declare const both: Thing[];
export declare const two: string | number | boolean | Thing | undefined;
export declare const more: bigint | Thing;
export declare const wider: string | number | bigint | boolean | Thing | undefined;
export declare const covered: string | Thing;
export declare class Room {
    private props;
    constructor(props: Readonly<{
        made: () => Thing;
    } & {
        content?: Content;
    }>);
    show(): Content;
}
export {};
