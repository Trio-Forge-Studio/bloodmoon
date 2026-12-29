import { Counted } from "./counts";

// Only one of these is known before the program runs. The import stays for the other.
export enum Late { One = 1, Two = Counted.One, Size = Counted.Size }
