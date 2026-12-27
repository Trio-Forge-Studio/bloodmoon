// Tuples in tuples that are compared, by types that are read only then: one of another length is another
// type, and does not count as the same one coming back, which would end the comparison.
export {};
// ---
declare function v(): A; const b: B = v(); interface A { v: [A2, 0, 0, 0] } interface A2 { w: [A3, 0, 0] } interface A3 { x: [A4, 0] } interface A4 { y: [1] } interface B { v: [B2, 0, 0, 0] } interface B2 { w: [B3, 0, 0] } interface B3 { x: [B4, 0] } interface B4 { y: [2] }
declare function v(): A; const b: B = v(); interface A { v: [A2] } interface A2 { w: [A3, 0] } interface A3 { x: [A4, 0, 0] } interface A4 { y: [1, 0, 0, 0] } interface B { v: [B2] } interface B2 { w: [B3, 0] } interface B3 { x: [B4, 0, 0] } interface B4 { y: [2, 0, 0, 0] }
declare function v(): A; const b: B = v(); interface A { v: [A2] } interface A2 { w: [A3, 0] } interface A3 { x: [1, 0, 0] } interface B { v: [B2] } interface B2 { w: [B3, 0] } interface B3 { x: [2, 0, 0] }
declare function v(): A; const b: B = v(); interface A { v: readonly [A2] } interface A2 { w: readonly [A3, 0] } interface A3 { x: readonly [A4, 0, 0] } interface A4 { y: 1 } interface B { v: readonly [B2] } interface B2 { w: readonly [B3, 0] } interface B3 { x: readonly [B4, 0, 0] } interface B4 { y: 2 }
declare function v(): A; const b: B = v(); interface A { v: [A2] } interface A2 { w: [A3] } interface A3 { x: [A4, 0] } interface A4 { y: 1 } interface B { v: [B2] } interface B2 { w: [B3] } interface B3 { x: [B4, 0] } interface B4 { y: 2 }
declare function v(): A; const b: B = v(); interface A { v: [A2] } interface A2 { w: [A3, 0] } interface A3 { x: [A4] } interface A4 { y: 1 } interface B { v: [B2] } interface B2 { w: [B3, 0] } interface B3 { x: [B4] } interface B4 { y: 2 }
declare function v(): A; const b: B = v(); interface A { v: [A2] } interface A2 { w: [A3, 0] } interface A3 { x: [A4] } interface A4 { y: [A5, 0] } interface A5 { z: 1 } interface B { v: [B2] } interface B2 { w: [B3, 0] } interface B3 { x: [B4] } interface B4 { y: [B5, 0] } interface B5 { z: 2 }
declare function v(): A; const b: B = v(); interface A { v: [A2, 0] } interface A2 { w: [A3, 0] } interface A3 { x: 1 } interface B { v: [B2, 0] } interface B2 { w: [B3, 0] } interface B3 { x: 2 }
declare function v(): E; const b: F = v(); interface E { v: [E2, E] } interface E2 { w: [E3, E, 0] } interface E3 { x: [1, E2] } interface F { v: [F2, F] } interface F2 { w: [F3, F, 0] } interface F3 { x: [2, F2] }
