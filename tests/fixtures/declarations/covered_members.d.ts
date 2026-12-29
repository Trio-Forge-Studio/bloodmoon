interface Alike1 {
    a: number;
    b: string;
}
interface Alike2 {
    a: number;
    b: string;
}
interface Wide {
    a: number;
}
interface Wider {
}
interface Other {
    z: boolean;
}
export declare const two12: (x: Alike1, y: Alike2) => Alike1;
export declare const two21: (x: Alike1, y: Alike2) => Alike1;
export declare const three123: (x: Alike1, y: Alike2, w: Wide) => Wide[];
export declare const three132: (x: Alike1, y: Alike2, w: Wide) => Wide[];
export declare const three213: (x: Alike1, y: Alike2, w: Wide) => Wide[];
export declare const three231: (x: Alike1, y: Alike2, w: Wide) => Wide[];
export declare const three312: (x: Alike1, y: Alike2, w: Wide) => Wide[];
export declare const three321: (x: Alike1, y: Alike2, w: Wide) => Wide[];
interface Under1 extends Alike1 {
    c: number;
}
interface Under2 extends Alike2 {
    c: number;
}
export declare const under12: (x: Alike1, y: Alike2, u: Under1, v: Under2) => Alike1[];
export declare const under21: (u: Under2, v: Under1, y: Alike2, x: Alike1) => Alike1[];
export declare const underLate: (y: Alike2, u: Under1, x: Alike1) => Alike1[];
export declare const chain: (x: Alike1, y: Alike2, w: Wide, v: Wider, o: Other) => Wider[];
export declare const apart: (x: Alike1, y: Alike2, o: Other) => (Alike1 | Other)[];
declare class Same1 {
    a: number;
    b: string;
}
declare class Same2 {
    a: number;
    b: string;
}
declare class Below extends Same1 {
}
export declare const classes: (x: Same1, y: Same2, z: Below) => (Same1 | Same2)[];
export declare const classesAndWide: (x: Same1, y: Same2, z: Below, w: Wide) => Wide[];
interface Red {
    kind: "red";
    a: number;
}
interface Red2 {
    kind: "red";
    a: number;
}
interface Blue {
    kind: "blue";
    a: number;
}
export declare const kinds: (x: Red, y: Red2, z: Blue) => (Blue | Red)[];
export declare const kindsAndWide: (x: Red, y: Red2, z: Blue, w: Wide) => Wide[];
export declare function bound<T extends Alike1 | Other>(t: T, x: Alike1, o: Other, w: Wide): (Other | Wide)[];
export declare function boundLast<T extends Alike1 | Other>(t: T, x: Alike2, o: Other, y: Alike1): (Alike1 | Other)[];
export {};
