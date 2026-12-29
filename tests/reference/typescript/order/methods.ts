interface Zed { z: 1 }
interface Bee { b: 1 }
declare const from: { do: (x: Zed) => void }['do'] | { do: (x: Bee) => void }['do'];
export const x = from;
interface Has<T> { do(x: T): void }
declare const from2: Has<Zed> | Has<Bee>;
export const y = from2.do;
