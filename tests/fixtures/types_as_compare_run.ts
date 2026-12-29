// A cast to a type of the language, then a comparison: `<` opens no type arguments.
const count: unknown = 1;
const text: unknown = "a";
print((count as number) < 2, count as number < 2, count as number > 2, text as string < "b");
