// rules: @typescript-eslint/array-type [{ "default": "array", "readonly": "generic" }]
type A = ReadonlyArray<number> | number[] | number[] | ReadonlyArray<number>;
type B = Readonly<number[]>;
type C = ReadonlyArray<(string | number)[]>;
