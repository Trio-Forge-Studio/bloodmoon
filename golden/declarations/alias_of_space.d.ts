declare namespace Types {
    type Id = number;
    namespace Deep {
        interface Row {
            id: Id;
        }
    }
}
import Id = Types.Id;
export declare const id: Id;
declare namespace Rows {
    namespace In {
        interface Row {
            a: 1;
        }
    }
}
import In = Rows.In;
import Row = In.Row;
export declare const row: Row;
declare namespace Both {
    type Id = string;
}
export declare namespace Outer {
    import Id = Both.Id;
    export const id: Id;
    namespace Hidden {
        type Id = boolean;
    }
    import Own = Hidden.Id;
    export const own: Own;
    export namespace Shown {
        type Id = 1;
    }
    import Seen = Shown.Id;
    export const seen: Seen;
    export {};
}
declare enum Color {
    Red = 0,
    Blue = 1
}
import Red = Color.Red;
export declare const red: Red;
declare namespace Whole {
    type A = 1;
}
import W = Whole;
export declare const whole: W.A;
declare namespace Given {
    type A = 2;
}
export import G = Given.A;
export {};
