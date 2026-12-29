import { Box, both, lit, nested, twice } from "./lit";

export declare const lits: ReturnType<typeof lit<number>> | ReturnType<typeof lit<string>> | ReturnType<typeof lit<boolean>>;
export const nests = math.random() > 0.5 ? nested(1) : nested("a");
export const twices = math.random() > 0.5 ? twice(1) : twice("a");
export const seconds = math.random() > 0.5 ? both("a", 1) : both("a", "b");
export const boxes = math.random() > 0.5 ? new Box(1).shown() : new Box("a").shown();
export const held = lits.made;
