// rules: @typescript-eslint/explicit-function-return-type
declare const props: { a: () => number };
export const a = <frame Event={{ Changed: () => {} }} key={() => 1} />;
export const b = <frame {...props} {...{ a: () => 1 }}>{() => 1}</frame>;
export const c = <T,>(d: T) => d;
