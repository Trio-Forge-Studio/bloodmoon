interface Box<T> { value: T; get(): T }
interface Boxes { new <T>(value: T, ...more: number[]): Box<T> }
declare const boxes: { Kind: Boxes; pick(i: number): Boxes };
declare const Boxed: Boxes;
declare const list: number[];
let i = 0;
export const a = new Boxed(1);
export const b = new boxes.Kind("x").get();
export const c = new (boxes.pick(1))(i++, i);
export const d = new Boxed(1, ...list);
new Boxed(new Boxed<number>(2));
