import { Kind, mark, NAME } from "./keys";
import { Arrow, View } from "./views";

export const names = [View.displayName, View[NAME], Arrow[NAME], View({ size: 1 })];
export const others = [View[2], Arrow[mark], Arrow[Kind.Small], View.only];
export const both = { View, Arrow };
print(View.big, View.deep, names, others);
