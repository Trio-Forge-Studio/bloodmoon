export {};
declare const plain: [number, string] | [a: number, b: string] | [b: number, a: string];
declare const plain2: [b: number, a: string] | [a: number, b: string] | [number, string];
print(plain, plain2);
