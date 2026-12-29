declare const M: new <S>() => S & { z: 1 };
export declare class D extends M<D> { }
