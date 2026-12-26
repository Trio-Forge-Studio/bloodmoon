export {};
declare function unbox<T>(boxes: { [K in keyof T]: { value: T[K] } }): T;
const one = unbox({ b: { value: "x" as string } });
const two = unbox({ a: { value: 1 as number } });
const either = math.random() > 0.5 ? one : two;
const flip = math.random() > 0.5 ? two : one;
print(either, flip);
