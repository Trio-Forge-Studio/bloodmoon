export type Unused = number;
export interface Limits {
    /** The least it can be. */
    readonly low?: number;
    readonly high?: number;
    [name: string]: number | undefined;
}
type Listener = (count: number, previous?: number) => void;
/** How much a counter moves by. */
export declare const step = 1;
export declare let pace: number;
export declare function setStep(by: number): void;
/**
 * Counts.
 *
 * ```ts
 * new Counter(1).add();
 * ```
 */
export default class Counter {
    readonly owner: string;
    static readonly NAME = "counter";
    private static made;
    /** What it is at. */
    count: number;
    protected readonly listeners: Listener[];
    private limits?;
    constructor(from: number, owner?: string);
    /** Adds `by`, and says what it comes to. */
    add(by?: number): number;
    connect(listener: Listener): () => void;
    limit(limits: Limits): this;
    private clamp;
    static total(): number;
}
export {};
