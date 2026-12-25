// rules: @typescript-eslint/array-type [{ "default": "array", "readonly": "generic" }]
type A = readonly number[] | number[] | Array<number> | ReadonlyArray<number>;
type B = Readonly<number[]>;
type C = readonly (string | number)[][];
