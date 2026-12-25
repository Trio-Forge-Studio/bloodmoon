export { A as B };
export default class A { a = 4; }
export const all = {} as { a: A; b: typeof A };
