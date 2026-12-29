import { isSpace } from "./spaces";
export const starts = (code: number) => !isSpace(code);
