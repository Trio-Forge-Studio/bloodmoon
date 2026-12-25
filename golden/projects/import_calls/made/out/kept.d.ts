declare class Kept {
    static readonly size = 1;
    static make(this: void): Kept;
    static own: () => number;
    name: string;
}
export = Kept;
