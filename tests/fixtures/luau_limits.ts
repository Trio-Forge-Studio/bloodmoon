// What Luau has room for: 200 local variables at once, 200 variables of the functions around a function, and 255
// registers. Luau does not load a file with one more, and Bloodmoon refuses it, so a count that is one too high
// refuses this one. Each function below, and the file at its end, has as many as one of these allows.
function give(n: number) {
	return n;
}

// 200 at once.
function atOnce() {
	const a0 = give(0), a1 = give(1), a2 = give(2), a3 = give(3), a4 = give(4), a5 = give(5), a6 = give(6), a7 = give(7), a8 = give(8), a9 = give(9);
	const a10 = give(10), a11 = give(11), a12 = give(12), a13 = give(13), a14 = give(14), a15 = give(15), a16 = give(16), a17 = give(17), a18 = give(18), a19 = give(19);
	const a20 = give(20), a21 = give(21), a22 = give(22), a23 = give(23), a24 = give(24), a25 = give(25), a26 = give(26), a27 = give(27), a28 = give(28), a29 = give(29);
	const a30 = give(30), a31 = give(31), a32 = give(32), a33 = give(33), a34 = give(34), a35 = give(35), a36 = give(36), a37 = give(37), a38 = give(38), a39 = give(39);
	const a40 = give(40), a41 = give(41), a42 = give(42), a43 = give(43), a44 = give(44), a45 = give(45), a46 = give(46), a47 = give(47), a48 = give(48), a49 = give(49);
	const a50 = give(50), a51 = give(51), a52 = give(52), a53 = give(53), a54 = give(54), a55 = give(55), a56 = give(56), a57 = give(57), a58 = give(58), a59 = give(59);
	const a60 = give(60), a61 = give(61), a62 = give(62), a63 = give(63), a64 = give(64), a65 = give(65), a66 = give(66), a67 = give(67), a68 = give(68), a69 = give(69);
	const a70 = give(70), a71 = give(71), a72 = give(72), a73 = give(73), a74 = give(74), a75 = give(75), a76 = give(76), a77 = give(77), a78 = give(78), a79 = give(79);
	const a80 = give(80), a81 = give(81), a82 = give(82), a83 = give(83), a84 = give(84), a85 = give(85), a86 = give(86), a87 = give(87), a88 = give(88), a89 = give(89);
	const a90 = give(90), a91 = give(91), a92 = give(92), a93 = give(93), a94 = give(94), a95 = give(95), a96 = give(96), a97 = give(97), a98 = give(98), a99 = give(99);
	const a100 = give(100), a101 = give(101), a102 = give(102), a103 = give(103), a104 = give(104), a105 = give(105), a106 = give(106), a107 = give(107), a108 = give(108), a109 = give(109);
	const a110 = give(110), a111 = give(111), a112 = give(112), a113 = give(113), a114 = give(114), a115 = give(115), a116 = give(116), a117 = give(117), a118 = give(118), a119 = give(119);
	const a120 = give(120), a121 = give(121), a122 = give(122), a123 = give(123), a124 = give(124), a125 = give(125), a126 = give(126), a127 = give(127), a128 = give(128), a129 = give(129);
	const a130 = give(130), a131 = give(131), a132 = give(132), a133 = give(133), a134 = give(134), a135 = give(135), a136 = give(136), a137 = give(137), a138 = give(138), a139 = give(139);
	const a140 = give(140), a141 = give(141), a142 = give(142), a143 = give(143), a144 = give(144), a145 = give(145), a146 = give(146), a147 = give(147), a148 = give(148), a149 = give(149);
	const a150 = give(150), a151 = give(151), a152 = give(152), a153 = give(153), a154 = give(154), a155 = give(155), a156 = give(156), a157 = give(157), a158 = give(158), a159 = give(159);
	const a160 = give(160), a161 = give(161), a162 = give(162), a163 = give(163), a164 = give(164), a165 = give(165), a166 = give(166), a167 = give(167), a168 = give(168), a169 = give(169);
	const a170 = give(170), a171 = give(171), a172 = give(172), a173 = give(173), a174 = give(174), a175 = give(175), a176 = give(176), a177 = give(177), a178 = give(178), a179 = give(179);
	const a180 = give(180), a181 = give(181), a182 = give(182), a183 = give(183), a184 = give(184), a185 = give(185), a186 = give(186), a187 = give(187), a188 = give(188), a189 = give(189);
	const a190 = give(190), a191 = give(191), a192 = give(192), a193 = give(193), a194 = give(194), a195 = give(195), a196 = give(196), a197 = give(197), a198 = give(198), a199 = give(199);
	print(a0 + a1 + a2 + a3 + a4 + a5 + a6 + a7 + a8 + a9 + a10 + a11 + a12 + a13 + a14 + a15 + a16 + a17 + a18 + a19);
	print(a20 + a21 + a22 + a23 + a24 + a25 + a26 + a27 + a28 + a29 + a30 + a31 + a32 + a33 + a34 + a35 + a36 + a37 + a38 + a39);
	print(a40 + a41 + a42 + a43 + a44 + a45 + a46 + a47 + a48 + a49 + a50 + a51 + a52 + a53 + a54 + a55 + a56 + a57 + a58 + a59);
	print(a60 + a61 + a62 + a63 + a64 + a65 + a66 + a67 + a68 + a69 + a70 + a71 + a72 + a73 + a74 + a75 + a76 + a77 + a78 + a79);
	print(a80 + a81 + a82 + a83 + a84 + a85 + a86 + a87 + a88 + a89 + a90 + a91 + a92 + a93 + a94 + a95 + a96 + a97 + a98 + a99);
	print(a100 + a101 + a102 + a103 + a104 + a105 + a106 + a107 + a108 + a109 + a110 + a111 + a112 + a113 + a114 + a115 + a116 + a117 + a118 + a119);
	print(a120 + a121 + a122 + a123 + a124 + a125 + a126 + a127 + a128 + a129 + a130 + a131 + a132 + a133 + a134 + a135 + a136 + a137 + a138 + a139);
	print(a140 + a141 + a142 + a143 + a144 + a145 + a146 + a147 + a148 + a149 + a150 + a151 + a152 + a153 + a154 + a155 + a156 + a157 + a158 + a159);
	print(a160 + a161 + a162 + a163 + a164 + a165 + a166 + a167 + a168 + a169 + a170 + a171 + a172 + a173 + a174 + a175 + a176 + a177 + a178 + a179);
	print(a180 + a181 + a182 + a183 + a184 + a185 + a186 + a187 + a188 + a189 + a190 + a191 + a192 + a193 + a194 + a195 + a196 + a197 + a198 + a199);
}

// Constants take no place, so these stand beside 200 that do.
function besideConstants() {
	const c0 = 0, c1 = 1, c2 = 2, c3 = 3, c4 = 4, c5 = 5, c6 = 6, c7 = 7, c8 = 8, c9 = 9;
	const c10 = 10, c11 = 11, c12 = 12, c13 = 13, c14 = 14, c15 = 15, c16 = 16, c17 = 17, c18 = 18, c19 = 19;
	const c20 = 20, c21 = 21, c22 = 22, c23 = 23, c24 = 24, c25 = 25, c26 = 26, c27 = 27, c28 = 28, c29 = 29;
	const c30 = 30, c31 = 31, c32 = 32, c33 = 33, c34 = 34, c35 = 35, c36 = 36, c37 = 37, c38 = 38, c39 = 39;
	const c40 = 40, c41 = 41, c42 = 42, c43 = 43, c44 = 44, c45 = 45, c46 = 46, c47 = 47, c48 = 48, c49 = 49;
	const d0 = "d0", d1 = "d1", d2 = "d2", d3 = "d3", d4 = "d4", d5 = "d5", d6 = "d6", d7 = "d7", d8 = "d8", d9 = "d9";
	const d10 = "d10", d11 = "d11", d12 = "d12", d13 = "d13", d14 = "d14", d15 = "d15", d16 = "d16", d17 = "d17", d18 = "d18", d19 = "d19";
	const d20 = "d20", d21 = "d21", d22 = "d22", d23 = "d23", d24 = "d24";
	const e0 = give(0), e1 = give(1), e2 = give(2), e3 = give(3), e4 = give(4), e5 = give(5), e6 = give(6), e7 = give(7), e8 = give(8), e9 = give(9);
	const e10 = give(10), e11 = give(11), e12 = give(12), e13 = give(13), e14 = give(14), e15 = give(15), e16 = give(16), e17 = give(17), e18 = give(18), e19 = give(19);
	const e20 = give(20), e21 = give(21), e22 = give(22), e23 = give(23), e24 = give(24), e25 = give(25), e26 = give(26), e27 = give(27), e28 = give(28), e29 = give(29);
	const e30 = give(30), e31 = give(31), e32 = give(32), e33 = give(33), e34 = give(34), e35 = give(35), e36 = give(36), e37 = give(37), e38 = give(38), e39 = give(39);
	const e40 = give(40), e41 = give(41), e42 = give(42), e43 = give(43), e44 = give(44), e45 = give(45), e46 = give(46), e47 = give(47), e48 = give(48), e49 = give(49);
	const e50 = give(50), e51 = give(51), e52 = give(52), e53 = give(53), e54 = give(54), e55 = give(55), e56 = give(56), e57 = give(57), e58 = give(58), e59 = give(59);
	const e60 = give(60), e61 = give(61), e62 = give(62), e63 = give(63), e64 = give(64), e65 = give(65), e66 = give(66), e67 = give(67), e68 = give(68), e69 = give(69);
	const e70 = give(70), e71 = give(71), e72 = give(72), e73 = give(73), e74 = give(74), e75 = give(75), e76 = give(76), e77 = give(77), e78 = give(78), e79 = give(79);
	const e80 = give(80), e81 = give(81), e82 = give(82), e83 = give(83), e84 = give(84), e85 = give(85), e86 = give(86), e87 = give(87), e88 = give(88), e89 = give(89);
	const e90 = give(90), e91 = give(91), e92 = give(92), e93 = give(93), e94 = give(94), e95 = give(95), e96 = give(96), e97 = give(97), e98 = give(98), e99 = give(99);
	const e100 = give(100), e101 = give(101), e102 = give(102), e103 = give(103), e104 = give(104), e105 = give(105), e106 = give(106), e107 = give(107), e108 = give(108), e109 = give(109);
	const e110 = give(110), e111 = give(111), e112 = give(112), e113 = give(113), e114 = give(114), e115 = give(115), e116 = give(116), e117 = give(117), e118 = give(118), e119 = give(119);
	const e120 = give(120), e121 = give(121), e122 = give(122), e123 = give(123), e124 = give(124), e125 = give(125), e126 = give(126), e127 = give(127), e128 = give(128), e129 = give(129);
	const e130 = give(130), e131 = give(131), e132 = give(132), e133 = give(133), e134 = give(134), e135 = give(135), e136 = give(136), e137 = give(137), e138 = give(138), e139 = give(139);
	const e140 = give(140), e141 = give(141), e142 = give(142), e143 = give(143), e144 = give(144), e145 = give(145), e146 = give(146), e147 = give(147), e148 = give(148), e149 = give(149);
	const e150 = give(150), e151 = give(151), e152 = give(152), e153 = give(153), e154 = give(154), e155 = give(155), e156 = give(156), e157 = give(157), e158 = give(158), e159 = give(159);
	const e160 = give(160), e161 = give(161), e162 = give(162), e163 = give(163), e164 = give(164), e165 = give(165), e166 = give(166), e167 = give(167), e168 = give(168), e169 = give(169);
	const e170 = give(170), e171 = give(171), e172 = give(172), e173 = give(173), e174 = give(174), e175 = give(175), e176 = give(176), e177 = give(177), e178 = give(178), e179 = give(179);
	const e180 = give(180), e181 = give(181), e182 = give(182), e183 = give(183), e184 = give(184), e185 = give(185), e186 = give(186), e187 = give(187), e188 = give(188), e189 = give(189);
	const e190 = give(190), e191 = give(191), e192 = give(192), e193 = give(193), e194 = give(194), e195 = give(195), e196 = give(196), e197 = give(197), e198 = give(198), e199 = give(199);
	print(c0 + c1 + c2 + c3 + c4 + c5 + c6 + c7 + c8 + c9 + c10 + c11 + c12 + c13 + c14 + c15 + c16 + c17 + c18 + c19);
	print(c20 + c21 + c22 + c23 + c24 + c25 + c26 + c27 + c28 + c29 + c30 + c31 + c32 + c33 + c34 + c35 + c36 + c37 + c38 + c39);
	print(c40 + c41 + c42 + c43 + c44 + c45 + c46 + c47 + c48 + c49);
	print(d0 + d1 + d2 + d3 + d4 + d5 + d6 + d7 + d8 + d9 + d10 + d11 + d12 + d13 + d14 + d15 + d16 + d17 + d18 + d19 + d20 + d21 + d22 + d23 + d24);
	print(e0 + e1 + e2 + e3 + e4 + e5 + e6 + e7 + e8 + e9 + e10 + e11 + e12 + e13 + e14 + e15 + e16 + e17 + e18 + e19);
	print(e20 + e21 + e22 + e23 + e24 + e25 + e26 + e27 + e28 + e29 + e30 + e31 + e32 + e33 + e34 + e35 + e36 + e37 + e38 + e39);
	print(e40 + e41 + e42 + e43 + e44 + e45 + e46 + e47 + e48 + e49 + e50 + e51 + e52 + e53 + e54 + e55 + e56 + e57 + e58 + e59);
	print(e60 + e61 + e62 + e63 + e64 + e65 + e66 + e67 + e68 + e69 + e70 + e71 + e72 + e73 + e74 + e75 + e76 + e77 + e78 + e79);
	print(e80 + e81 + e82 + e83 + e84 + e85 + e86 + e87 + e88 + e89 + e90 + e91 + e92 + e93 + e94 + e95 + e96 + e97 + e98 + e99);
	print(e100 + e101 + e102 + e103 + e104 + e105 + e106 + e107 + e108 + e109 + e110 + e111 + e112 + e113 + e114 + e115 + e116 + e117 + e118 + e119);
	print(e120 + e121 + e122 + e123 + e124 + e125 + e126 + e127 + e128 + e129 + e130 + e131 + e132 + e133 + e134 + e135 + e136 + e137 + e138 + e139);
	print(e140 + e141 + e142 + e143 + e144 + e145 + e146 + e147 + e148 + e149 + e150 + e151 + e152 + e153 + e154 + e155 + e156 + e157 + e158 + e159);
	print(e160 + e161 + e162 + e163 + e164 + e165 + e166 + e167 + e168 + e169 + e170 + e171 + e172 + e173 + e174 + e175 + e176 + e177 + e178 + e179);
	print(e180 + e181 + e182 + e183 + e184 + e185 + e186 + e187 + e188 + e189 + e190 + e191 + e192 + e193 + e194 + e195 + e196 + e197 + e198 + e199);
}

// A call takes a register for each argument, above those of the variables.
function wide() {
	const f0 = give(0), f1 = give(1), f2 = give(2), f3 = give(3), f4 = give(4), f5 = give(5), f6 = give(6), f7 = give(7), f8 = give(8), f9 = give(9);
	const f10 = give(10), f11 = give(11), f12 = give(12), f13 = give(13), f14 = give(14), f15 = give(15), f16 = give(16), f17 = give(17), f18 = give(18), f19 = give(19);
	const f20 = give(20), f21 = give(21), f22 = give(22), f23 = give(23), f24 = give(24), f25 = give(25), f26 = give(26), f27 = give(27), f28 = give(28), f29 = give(29);
	const f30 = give(30), f31 = give(31), f32 = give(32), f33 = give(33), f34 = give(34), f35 = give(35), f36 = give(36), f37 = give(37), f38 = give(38), f39 = give(39);
	const f40 = give(40), f41 = give(41), f42 = give(42), f43 = give(43), f44 = give(44), f45 = give(45), f46 = give(46), f47 = give(47), f48 = give(48), f49 = give(49);
	const f50 = give(50), f51 = give(51), f52 = give(52), f53 = give(53), f54 = give(54), f55 = give(55), f56 = give(56), f57 = give(57), f58 = give(58), f59 = give(59);
	const f60 = give(60), f61 = give(61), f62 = give(62), f63 = give(63), f64 = give(64), f65 = give(65), f66 = give(66), f67 = give(67), f68 = give(68), f69 = give(69);
	const f70 = give(70), f71 = give(71), f72 = give(72), f73 = give(73), f74 = give(74), f75 = give(75), f76 = give(76), f77 = give(77), f78 = give(78), f79 = give(79);
	const f80 = give(80), f81 = give(81), f82 = give(82), f83 = give(83), f84 = give(84), f85 = give(85), f86 = give(86), f87 = give(87), f88 = give(88), f89 = give(89);
	const f90 = give(90), f91 = give(91), f92 = give(92), f93 = give(93), f94 = give(94), f95 = give(95), f96 = give(96), f97 = give(97), f98 = give(98), f99 = give(99);
	const f100 = give(100), f101 = give(101), f102 = give(102), f103 = give(103), f104 = give(104), f105 = give(105), f106 = give(106), f107 = give(107), f108 = give(108), f109 = give(109);
	const f110 = give(110), f111 = give(111), f112 = give(112), f113 = give(113), f114 = give(114), f115 = give(115), f116 = give(116), f117 = give(117), f118 = give(118), f119 = give(119);
	const f120 = give(120), f121 = give(121), f122 = give(122), f123 = give(123), f124 = give(124), f125 = give(125), f126 = give(126), f127 = give(127), f128 = give(128), f129 = give(129);
	const f130 = give(130), f131 = give(131), f132 = give(132), f133 = give(133), f134 = give(134), f135 = give(135), f136 = give(136), f137 = give(137), f138 = give(138), f139 = give(139);
	const f140 = give(140), f141 = give(141), f142 = give(142), f143 = give(143), f144 = give(144), f145 = give(145), f146 = give(146), f147 = give(147), f148 = give(148), f149 = give(149);
	const f150 = give(150), f151 = give(151), f152 = give(152), f153 = give(153), f154 = give(154), f155 = give(155), f156 = give(156), f157 = give(157), f158 = give(158), f159 = give(159);
	const f160 = give(160), f161 = give(161), f162 = give(162), f163 = give(163), f164 = give(164), f165 = give(165), f166 = give(166), f167 = give(167), f168 = give(168), f169 = give(169);
	const f170 = give(170), f171 = give(171), f172 = give(172), f173 = give(173), f174 = give(174), f175 = give(175), f176 = give(176), f177 = give(177), f178 = give(178), f179 = give(179);
	const f180 = give(180), f181 = give(181), f182 = give(182), f183 = give(183), f184 = give(184), f185 = give(185), f186 = give(186), f187 = give(187), f188 = give(188), f189 = give(189);
	const f190 = give(190), f191 = give(191), f192 = give(192), f193 = give(193), f194 = give(194), f195 = give(195), f196 = give(196), f197 = give(197), f198 = give(198), f199 = give(199);
	print(f0, f1, f2, f3, f4, f5, f6, f7, f8, f9, f10, f11, f12, f13, f14, f15, f16, f17, f18, f19, f20, f21, f22, f23, f24, f25, f26, f27, f28, f29, f30, f31, f32, f33, f34, f35, f36, f37, f38, f39, f40, f41, f42, f43, f44, f45, f46, f47, f48, f49, f50, f51, f52, f53);
	print(f0 + f1 + f2 + f3 + f4 + f5 + f6 + f7 + f8 + f9 + f10 + f11 + f12 + f13 + f14 + f15 + f16 + f17 + f18 + f19);
	print(f20 + f21 + f22 + f23 + f24 + f25 + f26 + f27 + f28 + f29 + f30 + f31 + f32 + f33 + f34 + f35 + f36 + f37 + f38 + f39);
	print(f40 + f41 + f42 + f43 + f44 + f45 + f46 + f47 + f48 + f49 + f50 + f51 + f52 + f53 + f54 + f55 + f56 + f57 + f58 + f59);
	print(f60 + f61 + f62 + f63 + f64 + f65 + f66 + f67 + f68 + f69 + f70 + f71 + f72 + f73 + f74 + f75 + f76 + f77 + f78 + f79);
	print(f80 + f81 + f82 + f83 + f84 + f85 + f86 + f87 + f88 + f89 + f90 + f91 + f92 + f93 + f94 + f95 + f96 + f97 + f98 + f99);
	print(f100 + f101 + f102 + f103 + f104 + f105 + f106 + f107 + f108 + f109 + f110 + f111 + f112 + f113 + f114 + f115 + f116 + f117 + f118 + f119);
	print(f120 + f121 + f122 + f123 + f124 + f125 + f126 + f127 + f128 + f129 + f130 + f131 + f132 + f133 + f134 + f135 + f136 + f137 + f138 + f139);
	print(f140 + f141 + f142 + f143 + f144 + f145 + f146 + f147 + f148 + f149 + f150 + f151 + f152 + f153 + f154 + f155 + f156 + f157 + f158 + f159);
	print(f160 + f161 + f162 + f163 + f164 + f165 + f166 + f167 + f168 + f169 + f170 + f171 + f172 + f173 + f174 + f175 + f176 + f177 + f178 + f179);
	print(f180 + f181 + f182 + f183 + f184 + f185 + f186 + f187 + f188 + f189 + f190 + f191 + f192 + f193 + f194 + f195 + f196 + f197 + f198 + f199);
}

// 200 of the functions around: 100 of the file and 100 of a function. Those that are written are shared, not copied.
let g0 = give(0), g1 = give(1), g2 = give(2), g3 = give(3), g4 = give(4), g5 = give(5), g6 = give(6), g7 = give(7), g8 = give(8), g9 = give(9);
let g10 = give(10), g11 = give(11), g12 = give(12), g13 = give(13), g14 = give(14), g15 = give(15), g16 = give(16), g17 = give(17), g18 = give(18), g19 = give(19);
let g20 = give(20), g21 = give(21), g22 = give(22), g23 = give(23), g24 = give(24), g25 = give(25), g26 = give(26), g27 = give(27), g28 = give(28), g29 = give(29);
let g30 = give(30), g31 = give(31), g32 = give(32), g33 = give(33), g34 = give(34), g35 = give(35), g36 = give(36), g37 = give(37), g38 = give(38), g39 = give(39);
let g40 = give(40), g41 = give(41), g42 = give(42), g43 = give(43), g44 = give(44), g45 = give(45), g46 = give(46), g47 = give(47), g48 = give(48), g49 = give(49);
let g50 = give(50), g51 = give(51), g52 = give(52), g53 = give(53), g54 = give(54), g55 = give(55), g56 = give(56), g57 = give(57), g58 = give(58), g59 = give(59);
let g60 = give(60), g61 = give(61), g62 = give(62), g63 = give(63), g64 = give(64), g65 = give(65), g66 = give(66), g67 = give(67), g68 = give(68), g69 = give(69);
let g70 = give(70), g71 = give(71), g72 = give(72), g73 = give(73), g74 = give(74), g75 = give(75), g76 = give(76), g77 = give(77), g78 = give(78), g79 = give(79);
let g80 = give(80), g81 = give(81), g82 = give(82), g83 = give(83), g84 = give(84), g85 = give(85), g86 = give(86), g87 = give(87), g88 = give(88), g89 = give(89);
let g90 = give(90), g91 = give(91), g92 = give(92), g93 = give(93), g94 = give(94), g95 = give(95), g96 = give(96), g97 = give(97), g98 = give(98), g99 = give(99);
function around() {
	let h0 = give(0), h1 = give(1), h2 = give(2), h3 = give(3), h4 = give(4), h5 = give(5), h6 = give(6), h7 = give(7), h8 = give(8), h9 = give(9);
	let h10 = give(10), h11 = give(11), h12 = give(12), h13 = give(13), h14 = give(14), h15 = give(15), h16 = give(16), h17 = give(17), h18 = give(18), h19 = give(19);
	let h20 = give(20), h21 = give(21), h22 = give(22), h23 = give(23), h24 = give(24), h25 = give(25), h26 = give(26), h27 = give(27), h28 = give(28), h29 = give(29);
	let h30 = give(30), h31 = give(31), h32 = give(32), h33 = give(33), h34 = give(34), h35 = give(35), h36 = give(36), h37 = give(37), h38 = give(38), h39 = give(39);
	let h40 = give(40), h41 = give(41), h42 = give(42), h43 = give(43), h44 = give(44), h45 = give(45), h46 = give(46), h47 = give(47), h48 = give(48), h49 = give(49);
	let h50 = give(50), h51 = give(51), h52 = give(52), h53 = give(53), h54 = give(54), h55 = give(55), h56 = give(56), h57 = give(57), h58 = give(58), h59 = give(59);
	let h60 = give(60), h61 = give(61), h62 = give(62), h63 = give(63), h64 = give(64), h65 = give(65), h66 = give(66), h67 = give(67), h68 = give(68), h69 = give(69);
	let h70 = give(70), h71 = give(71), h72 = give(72), h73 = give(73), h74 = give(74), h75 = give(75), h76 = give(76), h77 = give(77), h78 = give(78), h79 = give(79);
	let h80 = give(80), h81 = give(81), h82 = give(82), h83 = give(83), h84 = give(84), h85 = give(85), h86 = give(86), h87 = give(87), h88 = give(88), h89 = give(89);
	let h90 = give(90), h91 = give(91), h92 = give(92), h93 = give(93), h94 = give(94), h95 = give(95), h96 = give(96), h97 = give(97), h98 = give(98), h99 = give(99);
	return () => {
		return () => {
			g0 += 1; g1 += 1; g2 += 1; g3 += 1; g4 += 1; g5 += 1; g6 += 1; g7 += 1; g8 += 1; g9 += 1;
			h0 += 2; h1 += 2; h2 += 2; h3 += 2; h4 += 2; h5 += 2; h6 += 2; h7 += 2; h8 += 2; h9 += 2;
			g10 += 1; g11 += 1; g12 += 1; g13 += 1; g14 += 1; g15 += 1; g16 += 1; g17 += 1; g18 += 1; g19 += 1;
			h10 += 2; h11 += 2; h12 += 2; h13 += 2; h14 += 2; h15 += 2; h16 += 2; h17 += 2; h18 += 2; h19 += 2;
			g20 += 1; g21 += 1; g22 += 1; g23 += 1; g24 += 1; g25 += 1; g26 += 1; g27 += 1; g28 += 1; g29 += 1;
			h20 += 2; h21 += 2; h22 += 2; h23 += 2; h24 += 2; h25 += 2; h26 += 2; h27 += 2; h28 += 2; h29 += 2;
			g30 += 1; g31 += 1; g32 += 1; g33 += 1; g34 += 1; g35 += 1; g36 += 1; g37 += 1; g38 += 1; g39 += 1;
			h30 += 2; h31 += 2; h32 += 2; h33 += 2; h34 += 2; h35 += 2; h36 += 2; h37 += 2; h38 += 2; h39 += 2;
			g40 += 1; g41 += 1; g42 += 1; g43 += 1; g44 += 1; g45 += 1; g46 += 1; g47 += 1; g48 += 1; g49 += 1;
			h40 += 2; h41 += 2; h42 += 2; h43 += 2; h44 += 2; h45 += 2; h46 += 2; h47 += 2; h48 += 2; h49 += 2;
			g50 += 1; g51 += 1; g52 += 1; g53 += 1; g54 += 1; g55 += 1; g56 += 1; g57 += 1; g58 += 1; g59 += 1;
			h50 += 2; h51 += 2; h52 += 2; h53 += 2; h54 += 2; h55 += 2; h56 += 2; h57 += 2; h58 += 2; h59 += 2;
			g60 += 1; g61 += 1; g62 += 1; g63 += 1; g64 += 1; g65 += 1; g66 += 1; g67 += 1; g68 += 1; g69 += 1;
			h60 += 2; h61 += 2; h62 += 2; h63 += 2; h64 += 2; h65 += 2; h66 += 2; h67 += 2; h68 += 2; h69 += 2;
			g70 += 1; g71 += 1; g72 += 1; g73 += 1; g74 += 1; g75 += 1; g76 += 1; g77 += 1; g78 += 1; g79 += 1;
			h70 += 2; h71 += 2; h72 += 2; h73 += 2; h74 += 2; h75 += 2; h76 += 2; h77 += 2; h78 += 2; h79 += 2;
			g80 += 1; g81 += 1; g82 += 1; g83 += 1; g84 += 1; g85 += 1; g86 += 1; g87 += 1; g88 += 1; g89 += 1;
			h80 += 2; h81 += 2; h82 += 2; h83 += 2; h84 += 2; h85 += 2; h86 += 2; h87 += 2; h88 += 2; h89 += 2;
			g90 += 1; g91 += 1; g92 += 1; g93 += 1; g94 += 1; g95 += 1; g96 += 1; g97 += 1; g98 += 1; g99 += 1;
			h90 += 2; h91 += 2; h92 += 2; h93 += 2; h94 += 2; h95 += 2; h96 += 2; h97 += 2; h98 += 2; h99 += 2;
			print(g0 + g1 + g2 + g3 + g4 + g5 + g6 + g7 + g8 + g9 + g10 + g11 + g12 + g13 + g14 + g15 + g16 + g17 + g18 + g19);
			print(g20 + g21 + g22 + g23 + g24 + g25 + g26 + g27 + g28 + g29 + g30 + g31 + g32 + g33 + g34 + g35 + g36 + g37 + g38 + g39);
			print(g40 + g41 + g42 + g43 + g44 + g45 + g46 + g47 + g48 + g49 + g50 + g51 + g52 + g53 + g54 + g55 + g56 + g57 + g58 + g59);
			print(g60 + g61 + g62 + g63 + g64 + g65 + g66 + g67 + g68 + g69 + g70 + g71 + g72 + g73 + g74 + g75 + g76 + g77 + g78 + g79);
			print(g80 + g81 + g82 + g83 + g84 + g85 + g86 + g87 + g88 + g89 + g90 + g91 + g92 + g93 + g94 + g95 + g96 + g97 + g98 + g99);
			print(h0 + h1 + h2 + h3 + h4 + h5 + h6 + h7 + h8 + h9 + h10 + h11 + h12 + h13 + h14 + h15 + h16 + h17 + h18 + h19);
			print(h20 + h21 + h22 + h23 + h24 + h25 + h26 + h27 + h28 + h29 + h30 + h31 + h32 + h33 + h34 + h35 + h36 + h37 + h38 + h39);
			print(h40 + h41 + h42 + h43 + h44 + h45 + h46 + h47 + h48 + h49 + h50 + h51 + h52 + h53 + h54 + h55 + h56 + h57 + h58 + h59);
			print(h60 + h61 + h62 + h63 + h64 + h65 + h66 + h67 + h68 + h69 + h70 + h71 + h72 + h73 + h74 + h75 + h76 + h77 + h78 + h79);
			print(h80 + h81 + h82 + h83 + h84 + h85 + h86 + h87 + h88 + h89 + h90 + h91 + h92 + h93 + h94 + h95 + h96 + h97 + h98 + h99);
		};
	};
}
const inner = around()();

// The file is a function too. All that it declares is in use until its end, where the functions are called.
// That is 200 at once, also for a Luau that gives no place back before the end of the block.
const v0 = give(0), v1 = give(1), v2 = give(2), v3 = give(3), v4 = give(4), v5 = give(5), v6 = give(6), v7 = give(7), v8 = give(8), v9 = give(9);
const v10 = give(10), v11 = give(11), v12 = give(12), v13 = give(13), v14 = give(14), v15 = give(15), v16 = give(16), v17 = give(17), v18 = give(18), v19 = give(19);
const v20 = give(20), v21 = give(21), v22 = give(22), v23 = give(23), v24 = give(24), v25 = give(25), v26 = give(26), v27 = give(27), v28 = give(28), v29 = give(29);
const v30 = give(30), v31 = give(31), v32 = give(32), v33 = give(33), v34 = give(34), v35 = give(35), v36 = give(36), v37 = give(37), v38 = give(38), v39 = give(39);
const v40 = give(40), v41 = give(41), v42 = give(42), v43 = give(43), v44 = give(44), v45 = give(45), v46 = give(46), v47 = give(47), v48 = give(48), v49 = give(49);
const v50 = give(50), v51 = give(51), v52 = give(52), v53 = give(53), v54 = give(54), v55 = give(55), v56 = give(56), v57 = give(57), v58 = give(58), v59 = give(59);
const v60 = give(60), v61 = give(61), v62 = give(62), v63 = give(63), v64 = give(64), v65 = give(65), v66 = give(66), v67 = give(67), v68 = give(68), v69 = give(69);
const v70 = give(70), v71 = give(71), v72 = give(72), v73 = give(73), v74 = give(74), v75 = give(75), v76 = give(76), v77 = give(77), v78 = give(78), v79 = give(79);
const v80 = give(80), v81 = give(81), v82 = give(82), v83 = give(83), v84 = give(84), v85 = give(85), v86 = give(86), v87 = give(87), v88 = give(88), v89 = give(89);
const v90 = give(90), v91 = give(91), v92 = give(92), v93 = give(93);
print(v0 + v1 + v2 + v3 + v4 + v5 + v6 + v7 + v8 + v9 + v10 + v11 + v12 + v13 + v14 + v15 + v16 + v17 + v18 + v19);
print(v20 + v21 + v22 + v23 + v24 + v25 + v26 + v27 + v28 + v29 + v30 + v31 + v32 + v33 + v34 + v35 + v36 + v37 + v38 + v39);
print(v40 + v41 + v42 + v43 + v44 + v45 + v46 + v47 + v48 + v49 + v50 + v51 + v52 + v53 + v54 + v55 + v56 + v57 + v58 + v59);
print(v60 + v61 + v62 + v63 + v64 + v65 + v66 + v67 + v68 + v69 + v70 + v71 + v72 + v73 + v74 + v75 + v76 + v77 + v78 + v79);
print(v80 + v81 + v82 + v83 + v84 + v85 + v86 + v87 + v88 + v89 + v90 + v91 + v92 + v93);
atOnce();
besideConstants();
wide();
inner();
inner();
around()()();
print(g0, g99);
