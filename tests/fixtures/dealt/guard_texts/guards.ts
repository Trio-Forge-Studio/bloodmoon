export const isText = (value: unknown) => typeIs(value, "string");
export const make = <T>(is: (value: unknown) => value is T) => (value: unknown) => is(value);
