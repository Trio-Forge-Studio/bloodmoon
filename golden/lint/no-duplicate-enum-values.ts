// rules: @typescript-eslint/no-duplicate-enum-values
enum Numbers { A = 1, B = 2, C = 1, D = 1.0, E = 0x1, F = 1_0, G = 10, H = 1, I = (1) }
enum Texts { A = "a", B = "b", C = 'a', D = `a`, E = "\u0061", F = "", G = "", H = "1", I = "a\nb", J = `a
b` }
enum Signs { A = -1, B = +1, C = 1, D = -1, E = 0, F = -0, G = +0, H = - -1, I = -0, J = 1e21, K = 1e21, L = .5, M = 0.5, N = -(1) }
const enum Kept { A = 3, B = 3, "c-d" = 3, "e" = 3 }
declare enum Outside { A = 4, B = 4 }
// Counted, computed, or once in each.
enum Counted { A, B = 0, C, D = 1, E = A, F = B, G = 1 + 0, H = `a`.size(), I = `${1}`, J = `${1}`, K = "x".size(), L = ~1, M = ~1 }
enum Again { A = 1 }
export type All = [Numbers, Texts, Signs, Kept, Outside, Counted, Again];
