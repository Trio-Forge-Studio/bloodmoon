// An exported class beside a namespace of the same name that is only declared.
export declare namespace A { namespace X { } }
class X { }
export class A { static X = X; }
export declare namespace Y { }
export class Y { }
