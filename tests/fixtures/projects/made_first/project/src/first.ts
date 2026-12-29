import { Box, both, lit, nested, twice } from "./lit";

print(lit(1), nested(1), twice(1), both("a", 1), new Box(1).shown());
print(lit("a"), nested("a"), twice("a"), both("a", "b"), new Box("a").shown());
export const FIRST = 1;
