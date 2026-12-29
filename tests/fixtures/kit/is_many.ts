// More types than Luau allows locals at the top of a file: the first 100 have a local function there, the others are in
// a table. The first holds all others, which hold it, and two by two each other: T99 has a function there, and T100 is in the table.
import { is } from "bloodmoon";

interface T0 { id: 0; t001?: T1; t002?: T2; t003?: T3; t004?: T4; t005?: T5; t006?: T6; t007?: T7; t008?: T8; t009?: T9; t010?: T10; t011?: T11; t012?: T12; t013?: T13; t014?: T14; t015?: T15; t016?: T16; t017?: T17; t018?: T18; t019?: T19; t020?: T20; t021?: T21; t022?: T22; t023?: T23; t024?: T24; t025?: T25; t026?: T26; t027?: T27; t028?: T28; t029?: T29; t030?: T30; t031?: T31; t032?: T32; t033?: T33; t034?: T34; t035?: T35; t036?: T36; t037?: T37; t038?: T38; t039?: T39; t040?: T40; t041?: T41; t042?: T42; t043?: T43; t044?: T44; t045?: T45; t046?: T46; t047?: T47; t048?: T48; t049?: T49; t050?: T50; t051?: T51; t052?: T52; t053?: T53; t054?: T54; t055?: T55; t056?: T56; t057?: T57; t058?: T58; t059?: T59; t060?: T60; t061?: T61; t062?: T62; t063?: T63; t064?: T64; t065?: T65; t066?: T66; t067?: T67; t068?: T68; t069?: T69; t070?: T70; t071?: T71; t072?: T72; t073?: T73; t074?: T74; t075?: T75; t076?: T76; t077?: T77; t078?: T78; t079?: T79; t080?: T80; t081?: T81; t082?: T82; t083?: T83; t084?: T84; t085?: T85; t086?: T86; t087?: T87; t088?: T88; t089?: T89; t090?: T90; t091?: T91; t092?: T92; t093?: T93; t094?: T94; t095?: T95; t096?: T96; t097?: T97; t098?: T98; t099?: T99; t100?: T100; t101?: T101; t102?: T102; t103?: T103; t104?: T104; t105?: T105; t106?: T106; t107?: T107; t108?: T108; t109?: T109; t110?: T110; t111?: T111; t112?: T112; t113?: T113; t114?: T114; t115?: T115; t116?: T116; t117?: T117; t118?: T118; t119?: T119; t120?: T120; t121?: T121; t122?: T122; t123?: T123; t124?: T124; t125?: T125; t126?: T126; t127?: T127; t128?: T128; t129?: T129; t130?: T130; t131?: T131; t132?: T132; t133?: T133; t134?: T134; t135?: T135; t136?: T136; t137?: T137; t138?: T138; t139?: T139; t140?: T140; t141?: T141; t142?: T142; t143?: T143; t144?: T144; t145?: T145; t146?: T146; t147?: T147; t148?: T148; t149?: T149; t150?: T150 }
interface T1 { id: 1; back?: T0; near?: T2 }
interface T2 { id: 2; back?: T0; near?: T1 }
interface T3 { id: 3; back?: T0; near?: T4 }
interface T4 { id: 4; back?: T0; near?: T3 }
interface T5 { id: 5; back?: T0; near?: T6 }
interface T6 { id: 6; back?: T0; near?: T5 }
interface T7 { id: 7; back?: T0; near?: T8 }
interface T8 { id: 8; back?: T0; near?: T7 }
interface T9 { id: 9; back?: T0; near?: T10 }
interface T10 { id: 10; back?: T0; near?: T9 }
interface T11 { id: 11; back?: T0; near?: T12 }
interface T12 { id: 12; back?: T0; near?: T11 }
interface T13 { id: 13; back?: T0; near?: T14 }
interface T14 { id: 14; back?: T0; near?: T13 }
interface T15 { id: 15; back?: T0; near?: T16 }
interface T16 { id: 16; back?: T0; near?: T15 }
interface T17 { id: 17; back?: T0; near?: T18 }
interface T18 { id: 18; back?: T0; near?: T17 }
interface T19 { id: 19; back?: T0; near?: T20 }
interface T20 { id: 20; back?: T0; near?: T19 }
interface T21 { id: 21; back?: T0; near?: T22 }
interface T22 { id: 22; back?: T0; near?: T21 }
interface T23 { id: 23; back?: T0; near?: T24 }
interface T24 { id: 24; back?: T0; near?: T23 }
interface T25 { id: 25; back?: T0; near?: T26 }
interface T26 { id: 26; back?: T0; near?: T25 }
interface T27 { id: 27; back?: T0; near?: T28 }
interface T28 { id: 28; back?: T0; near?: T27 }
interface T29 { id: 29; back?: T0; near?: T30 }
interface T30 { id: 30; back?: T0; near?: T29 }
interface T31 { id: 31; back?: T0; near?: T32 }
interface T32 { id: 32; back?: T0; near?: T31 }
interface T33 { id: 33; back?: T0; near?: T34 }
interface T34 { id: 34; back?: T0; near?: T33 }
interface T35 { id: 35; back?: T0; near?: T36 }
interface T36 { id: 36; back?: T0; near?: T35 }
interface T37 { id: 37; back?: T0; near?: T38 }
interface T38 { id: 38; back?: T0; near?: T37 }
interface T39 { id: 39; back?: T0; near?: T40 }
interface T40 { id: 40; back?: T0; near?: T39 }
interface T41 { id: 41; back?: T0; near?: T42 }
interface T42 { id: 42; back?: T0; near?: T41 }
interface T43 { id: 43; back?: T0; near?: T44 }
interface T44 { id: 44; back?: T0; near?: T43 }
interface T45 { id: 45; back?: T0; near?: T46 }
interface T46 { id: 46; back?: T0; near?: T45 }
interface T47 { id: 47; back?: T0; near?: T48 }
interface T48 { id: 48; back?: T0; near?: T47 }
interface T49 { id: 49; back?: T0; near?: T50 }
interface T50 { id: 50; back?: T0; near?: T49 }
interface T51 { id: 51; back?: T0; near?: T52 }
interface T52 { id: 52; back?: T0; near?: T51 }
interface T53 { id: 53; back?: T0; near?: T54 }
interface T54 { id: 54; back?: T0; near?: T53 }
interface T55 { id: 55; back?: T0; near?: T56 }
interface T56 { id: 56; back?: T0; near?: T55 }
interface T57 { id: 57; back?: T0; near?: T58 }
interface T58 { id: 58; back?: T0; near?: T57 }
interface T59 { id: 59; back?: T0; near?: T60 }
interface T60 { id: 60; back?: T0; near?: T59 }
interface T61 { id: 61; back?: T0; near?: T62 }
interface T62 { id: 62; back?: T0; near?: T61 }
interface T63 { id: 63; back?: T0; near?: T64 }
interface T64 { id: 64; back?: T0; near?: T63 }
interface T65 { id: 65; back?: T0; near?: T66 }
interface T66 { id: 66; back?: T0; near?: T65 }
interface T67 { id: 67; back?: T0; near?: T68 }
interface T68 { id: 68; back?: T0; near?: T67 }
interface T69 { id: 69; back?: T0; near?: T70 }
interface T70 { id: 70; back?: T0; near?: T69 }
interface T71 { id: 71; back?: T0; near?: T72 }
interface T72 { id: 72; back?: T0; near?: T71 }
interface T73 { id: 73; back?: T0; near?: T74 }
interface T74 { id: 74; back?: T0; near?: T73 }
interface T75 { id: 75; back?: T0; near?: T76 }
interface T76 { id: 76; back?: T0; near?: T75 }
interface T77 { id: 77; back?: T0; near?: T78 }
interface T78 { id: 78; back?: T0; near?: T77 }
interface T79 { id: 79; back?: T0; near?: T80 }
interface T80 { id: 80; back?: T0; near?: T79 }
interface T81 { id: 81; back?: T0; near?: T82 }
interface T82 { id: 82; back?: T0; near?: T81 }
interface T83 { id: 83; back?: T0; near?: T84 }
interface T84 { id: 84; back?: T0; near?: T83 }
interface T85 { id: 85; back?: T0; near?: T86 }
interface T86 { id: 86; back?: T0; near?: T85 }
interface T87 { id: 87; back?: T0; near?: T88 }
interface T88 { id: 88; back?: T0; near?: T87 }
interface T89 { id: 89; back?: T0; near?: T90 }
interface T90 { id: 90; back?: T0; near?: T89 }
interface T91 { id: 91; back?: T0; near?: T92 }
interface T92 { id: 92; back?: T0; near?: T91 }
interface T93 { id: 93; back?: T0; near?: T94 }
interface T94 { id: 94; back?: T0; near?: T93 }
interface T95 { id: 95; back?: T0; near?: T96 }
interface T96 { id: 96; back?: T0; near?: T95 }
interface T97 { id: 97; back?: T0; near?: T98 }
interface T98 { id: 98; back?: T0; near?: T97 }
interface T99 { id: 99; back?: T0; near?: T100 }
interface T100 { id: 100; back?: T0; near?: T99 }
interface T101 { id: 101; back?: T0; near?: T102 }
interface T102 { id: 102; back?: T0; near?: T101 }
interface T103 { id: 103; back?: T0; near?: T104 }
interface T104 { id: 104; back?: T0; near?: T103 }
interface T105 { id: 105; back?: T0; near?: T106 }
interface T106 { id: 106; back?: T0; near?: T105 }
interface T107 { id: 107; back?: T0; near?: T108 }
interface T108 { id: 108; back?: T0; near?: T107 }
interface T109 { id: 109; back?: T0; near?: T110 }
interface T110 { id: 110; back?: T0; near?: T109 }
interface T111 { id: 111; back?: T0; near?: T112 }
interface T112 { id: 112; back?: T0; near?: T111 }
interface T113 { id: 113; back?: T0; near?: T114 }
interface T114 { id: 114; back?: T0; near?: T113 }
interface T115 { id: 115; back?: T0; near?: T116 }
interface T116 { id: 116; back?: T0; near?: T115 }
interface T117 { id: 117; back?: T0; near?: T118 }
interface T118 { id: 118; back?: T0; near?: T117 }
interface T119 { id: 119; back?: T0; near?: T120 }
interface T120 { id: 120; back?: T0; near?: T119 }
interface T121 { id: 121; back?: T0; near?: T122 }
interface T122 { id: 122; back?: T0; near?: T121 }
interface T123 { id: 123; back?: T0; near?: T124 }
interface T124 { id: 124; back?: T0; near?: T123 }
interface T125 { id: 125; back?: T0; near?: T126 }
interface T126 { id: 126; back?: T0; near?: T125 }
interface T127 { id: 127; back?: T0; near?: T128 }
interface T128 { id: 128; back?: T0; near?: T127 }
interface T129 { id: 129; back?: T0; near?: T130 }
interface T130 { id: 130; back?: T0; near?: T129 }
interface T131 { id: 131; back?: T0; near?: T132 }
interface T132 { id: 132; back?: T0; near?: T131 }
interface T133 { id: 133; back?: T0; near?: T134 }
interface T134 { id: 134; back?: T0; near?: T133 }
interface T135 { id: 135; back?: T0; near?: T136 }
interface T136 { id: 136; back?: T0; near?: T135 }
interface T137 { id: 137; back?: T0; near?: T138 }
interface T138 { id: 138; back?: T0; near?: T137 }
interface T139 { id: 139; back?: T0; near?: T140 }
interface T140 { id: 140; back?: T0; near?: T139 }
interface T141 { id: 141; back?: T0; near?: T142 }
interface T142 { id: 142; back?: T0; near?: T141 }
interface T143 { id: 143; back?: T0; near?: T144 }
interface T144 { id: 144; back?: T0; near?: T143 }
interface T145 { id: 145; back?: T0; near?: T146 }
interface T146 { id: 146; back?: T0; near?: T145 }
interface T147 { id: 147; back?: T0; near?: T148 }
interface T148 { id: 148; back?: T0; near?: T147 }
interface T149 { id: 149; back?: T0; near?: T150 }
interface T150 { id: 150; back?: T0; near?: T149 }

assert(is<T0>({ id: 0, t001: { id: 1 }, t099: { id: 99 }, t150: { id: 150 } }));
assert(!is<T0>({ id: 0, t001: { id: 2 } }) && !is<T0>({ id: 0, t150: { id: 149 } }));
assert(is<T99>({ id: 99, near: { id: 100, near: { id: 99, back: { id: 0 } } } }));
assert(!is<T99>({ id: 99, near: { id: 100, near: { id: 99, back: { id: 1 } } } }) && !is<T99>({ id: 99, near: { id: 99 } }));
assert(is<T149>({ id: 149, near: { id: 150, near: { id: 149 } } }) && !is<T149>({ id: 149, near: { id: 150, near: { id: 150 } } }));

// As many as a union may have.
type Digit = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;
type Code = `${"a" | "b" | "c" | "d" | "e"}${Digit}${Digit}`;
const code: unknown = "e99";
assert(is<Code>(code) && !is<Code>("f00"));
