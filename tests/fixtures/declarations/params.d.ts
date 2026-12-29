export declare function one(
/** The first. */
first: number, 
/** The second. */
second: string, 
/** The third. */ third?: number, 
/**
 * The last,
 * on lines.
 */
...rest: number[]): void;
export declare class Two {
    /** Kept. */
    readonly kept: number;
    constructor(
    /** Kept. */
    kept: number, 
    /** Given. */
    given: string);
    method(
    /** Here. */ here: number): void;
}
export interface Three {
    call(
    /** What. */
    what: unknown): void;
    new (
    /** From. */
    from: number): Three;
}
export type Four = (
/** Of. */
of: number) => void;
export declare const five: (
/** Inferred. */
inferred?: number) => number;
