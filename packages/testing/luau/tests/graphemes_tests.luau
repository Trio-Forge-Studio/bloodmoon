local help = require("./roblox_world")
local graphemes = require("../graphemes")
local same, raises = help.same, help.raises

-- The clusters as "first-last" in a row, with the places of the whole text.
local function cut(text: any, i: any, j: any): string
	local found = {}
	for first, last in graphemes(text, i, j) do
		table.insert(found, `{first}-{last}`)
	end
	return table.concat(found, " ")
end

local tests = {}

tests["every byte of an ASCII text is a cluster"] = function()
	same(cut("abc"), "1-1 2-2 3-3")
	same(cut("a b!"), "1-1 2-2 3-3 4-4")
	same(cut("a\0b\127"), "1-1 2-2 3-3 4-4")
end

tests["a line break of two is one cluster, and no other pair of controls is"] = function()
	same(cut("a\r\nb"), "1-1 2-3 4-4")
	same(cut("\n\r"), "1-1 2-2")
	same(cut("\r\r\n\n"), "1-1 2-3 4-4")
	same(cut("\r\n\r\n"), "1-2 3-4")
	-- Also when the text is not ASCII, and a control cuts what is before and after it.
	same(cut("\u{E9}\r\n\u{E9}"), "1-2 3-4 5-6")
	same(cut("a\u{301}\n\u{301}"), "1-3 4-4 5-6")
end

tests["a combining accent stays with its letter"] = function()
	same(cut("e\u{301}x"), "1-3 4-4")
	same(cut("e\u{301}\u{323}x"), "1-5 6-6")
	-- At the start of the text it is a cluster of its own.
	same(cut("\u{301}x"), "1-2 3-3")
	same(cut("\u{E9}\u{E8}"), "1-2 3-4")
end

tests["two letters of a flag are one cluster, and each pair after them is another"] = function()
	same(cut("\u{1F1E9}\u{1F1EA}"), "1-8")
	same(cut("\u{1F1E9}\u{1F1EA}\u{1F1EB}\u{1F1F7}"), "1-8 9-16")
	same(cut("\u{1F1E9}\u{1F1EA}\u{1F1EB}"), "1-8 9-12")
	same(cut("\u{1F1E9}\u{1F1EA}\u{1F1EB}\u{1F1F7}\u{1F1EC}"), "1-8 9-16 17-20")
	-- What comes between two letters cuts the count of pairs: this one has a letter alone and then a pair.
	same(cut("a\u{1F1E9}\u{1F1EA}\u{1F1EB}"), "1-1 2-9 10-13")
	same(cut("\u{1F1E9}a\u{1F1EA}\u{1F1EB}"), "1-4 5-5 6-13")
end

tests["a family of emoji joined by zero width joiners is one cluster"] = function()
	local family = "\u{1F468}\u{200D}\u{1F469}\u{200D}\u{1F467}"
	same(cut(family), "1-18")
	same(cut(family .. "a"), "1-18 19-19")
	same(cut("a" .. family .. family), "1-1 2-19 20-37")
	-- A joiner after a plain letter does not join what follows it, and one that comes twice does not either.
	same(cut("a\u{200D}\u{1F468}"), "1-4 5-8")
	same(cut("\u{1F468}\u{200D}\u{200D}\u{1F469}"), "1-10 11-14")
	-- With signs of extension between the picture and the joiner, as in a person with a skin tone and a profession.
	same(cut("\u{1F469}\u{1F3FD}\u{200D}\u{1F4BB}"), "1-15")
	same(cut("\u{1F3F3}\u{FE0F}\u{200D}\u{1F308}"), "1-14")
end

tests["a skin tone stays with its person, and a keycap with its digit"] = function()
	same(cut("\u{1F44D}\u{1F3FD}"), "1-8")
	same(cut("\u{1F44D}\u{1F44D}"), "1-4 5-8")
	same(cut("1\u{FE0F}\u{20E3}"), "1-7")
end

tests["Hangul in parts and as syllables"] = function()
	-- L V T
	same(cut("\u{1100}\u{1161}\u{11A8}"), "1-9")
	-- LV then T, and LVT then T
	same(cut("\u{AC00}\u{11A8}"), "1-6")
	same(cut("\u{AC01}\u{11A8}"), "1-6")
	-- L then LV, L then LVT, LV then V
	same(cut("\u{1100}\u{AC00}"), "1-6")
	same(cut("\u{1100}\u{AC01}"), "1-6")
	same(cut("\u{AC00}\u{1161}"), "1-6")
	-- No cut is made by T then V, by LV then L, nor by LVT then V.
	same(cut("\u{11A8}\u{1161}"), "1-3 4-6")
	same(cut("\u{AC00}\u{1100}"), "1-3 4-6")
	same(cut("\u{AC01}\u{1161}"), "1-3 4-6")
	-- Syllables: every 28th is an LV, the others an LVT, up to the last one.
	same(cut("\u{D55C}\u{AE00}"), "1-3 4-6")
	same(cut("\u{D7A3}\u{11A8}"), "1-6")
	same(cut("\u{D7A4}\u{11A8}"), "1-3 4-6")
	same(cut("\u{ABFF}\u{11A8}"), "1-3 4-6")
	same(cut("\u{AC1B}\u{11A8}"), "1-6")
	same(cut("\u{AC1C}\u{1161}"), "1-6")
	same(cut("\u{AC1B}\u{1161}"), "1-3 4-6")
end

tests["a conjunct of Devanagari has no cut after a virama, and other signs do not"] = function()
	same(cut("\u{915}\u{94D}\u{937}"), "1-9")
	same(cut("\u{915}\u{937}"), "1-3 4-6")
	-- With a joiner or a nukta between, and with two consonants joined in a row.
	same(cut("\u{915}\u{94D}\u{200D}\u{937}"), "1-12")
	same(cut("\u{915}\u{93C}\u{94D}\u{937}"), "1-12")
	same(cut("\u{915}\u{94D}\u{937}\u{94D}\u{924}"), "1-15")
	-- The virama must come after a consonant, and a sign that is no extension of an Indic break ends the run.
	same(cut("a\u{94D}\u{937}"), "1-4 5-7")
	same(cut("\u{915}\u{200C}\u{94D}\u{937}"), "1-9 10-12")
	same(cut("\u{915}\u{94D}\u{937}\u{937}"), "1-9 10-12")
	-- Other scripts with a virama.
	same(cut("\u{995}\u{9CD}\u{9B7}"), "1-9")
end

tests["Arabic letters are clusters, with their marks and the signs that come before"] = function()
	same(cut("\u{645}\u{631}\u{62D}\u{628}\u{627}"), "1-2 3-4 5-6 7-8 9-10")
	same(cut("\u{627}\u{64E}\u{645}"), "1-4 5-6")
	-- A sign that comes before holds the letter after it.
	same(cut("\u{600}1"), "1-3")
	same(cut("\u{600}\u{600}1x"), "1-5 6-6")
	-- But not a line break after it.
	same(cut("\u{600}\n"), "1-2 3-3")
end

tests["places count in bytes of the whole text, and from the end when negative"] = function()
	same(cut("abc", 2), "2-2 3-3")
	same(cut("abc", 1, 2), "1-1 2-2")
	same(cut("abc", 2, 2), "2-2")
	same(cut("abc", -1), "3-3")
	same(cut("abc", nil, -2), "1-1 2-2")
	same(cut("abc", -2, -2), "2-2")
	same(cut("abc", -3, -3), "1-1")
	same(cut("abc", 1, 3), "1-1 2-2 3-3")
	same(cut("a\u{301}bc", 4), "4-4 5-5")
	same(cut("a\u{301}bc", 1, 3), "1-3")
	same(cut("a\u{301}bc", -2), "4-4 5-5")
	same(cut("a\u{301}bc", -2, -2), "4-4")
	same(cut("a\u{301}bc", -5, -3), "1-3")
	same(cut("\u{1F468}\u{1F469}x", 5, 9), "5-8 9-9")
end

tests["a range with nothing in it, and an empty text, have no cluster"] = function()
	same(cut(""), "")
	same(cut("", 1), "")
	same(cut("", 1, 0), "")
	same(cut("abc", 4), "")
	same(cut("abc", 3, 2), "")
	same(cut("abc", 2, 0), "")
	same(cut("abc", 1, -4), "")
	same(cut("a\u{301}", 4), "")
	same(cut("\u{E9}", 2, 1), "")
	-- An iterator that is done stays done.
	local next = graphemes("a")
	same(next(), 1)
	same(next(), nil)
	same(next(), nil)
end

tests["a number and numbers as texts are taken as utf8.len takes them"] = function()
	same(cut(12), "1-1 2-2")
	same(cut("abc", "2"), "2-2 3-3")
	same(cut("abc", 2.9), "2-2 3-3")
	same(cut("abc", 1, 1.9), "1-1")
	same(cut("abc", -1.5), "3-3")
	same(cut("abc", nil, nil), "1-1 2-2 3-3")
end

tests["a wrong argument says so in the words of Luau"] = function()
	raises(function()
		graphemes(nil)
	end, "invalid argument #1 to 'graphemes' (string expected, got nil)")
	raises(function()
		graphemes({})
	end, "invalid argument #1 to 'graphemes' (string expected, got table)")
	raises(function()
		graphemes("a", "x")
	end, "invalid argument #2 to 'graphemes' (number expected, got string)")
	raises(function()
		graphemes("a", 1, {})
	end, "invalid argument #3 to 'graphemes' (number expected, got table)")
	raises(function()
		graphemes("a", 0 / 0)
	end, "invalid argument #2 to 'graphemes' (number has no integer representation)")
	raises(function()
		graphemes("a", 1, math.huge)
	end, "invalid argument #3 to 'graphemes' (number has no integer representation)")
end

tests["a place outside the text raises, as it does for utf8.len"] = function()
	raises(function()
		graphemes("abc", 0)
	end, "invalid argument #2 to 'graphemes' (initial position out of string)")
	raises(function()
		graphemes("abc", 5)
	end, "invalid argument #2 to 'graphemes' (initial position out of string)")
	raises(function()
		graphemes("abc", -4)
	end, "invalid argument #2 to 'graphemes' (initial position out of string)")
	raises(function()
		graphemes("", 2)
	end, "invalid argument #2 to 'graphemes' (initial position out of string)")
	raises(function()
		graphemes("abc", 1, 4)
	end, "invalid argument #3 to 'graphemes' (final position out of string)")
	-- Where utf8.len has none, either.
	for _, place in { { 0 }, { 5 }, { -4 }, { 1, 4 } } do
		same(pcall(utf8.len, "abc", table.unpack(place)), pcall(graphemes, "abc", table.unpack(place)))
	end
end

tests["a text that is not UTF-8 raises, and says what is not known"] = function()
	for _, text in { "\255", "a\192\128", "\226\130", "\237\160\128", "\244\144\128\128", "ab\128" } do
		raises(
			function()
				graphemes(text)
			end,
			"utf8.graphemes of a string that is not valid UTF-8 does not exist in bloodmoon test (what Roblox does is not documented)"
		)
	end
	-- Also when the range has nothing in it.
	raises(function()
		graphemes("\255", 2)
	end, "not valid UTF-8")
end

tests["a place inside a character or inside a cluster raises"] = function()
	local text = "a\u{301}bc\u{1F468}x"
	-- Bytes: a 1, accent 2-3, b 4, c 5, the man 6-9, x 10.
	raises(function()
		graphemes(text, 3)
	end, "utf8.graphemes from or to a place inside a character does not exist in bloodmoon test")
	raises(function()
		graphemes(text, 1, 2)
	end, "inside a character")
	raises(function()
		graphemes(text, 8)
	end, "inside a character")
	raises(function()
		graphemes(text, 1, -3)
	end, "inside a character")
	raises(function()
		graphemes(text, 2)
	end, "utf8.graphemes from or to a place inside a cluster does not exist in bloodmoon test")
	raises(function()
		graphemes(text, 1, 1)
	end, "inside a cluster")
	raises(function()
		graphemes("a\r\nb", 3)
	end, "inside a cluster")
	raises(function()
		graphemes("a\r\nb", 1, 2)
	end, "inside a cluster")
	-- Next to a cluster, not in it.
	same(cut(text, 4, 5), "4-4 5-5")
	same(cut(text, 4, 9), "4-4 5-5 6-9")
	same(cut(text, 1, 3), "1-3")
	same(cut("a\r\nb", 2, 3), "2-3")
	same(cut("a\r\nb", 4), "4-4")
end

tests["a mistake is told at the place that called, and the others are not told twice"] = function()
	local ok, thrown = pcall(function()
		graphemes(nil, nil, nil, 1)
	end)
	assert(not ok)
	assert(string.find(tostring(thrown), "^[^ ]*graphemes_tests[^ ]*:%d+: invalid argument #1"), tostring(thrown))
	local ok2, thrown2 = pcall(function()
		graphemes("\255", nil, nil, 1)
	end)
	assert(not ok2)
	assert(
		string.find(tostring(thrown2), "^[^ ]*graphemes_tests[^ ]*:%d+: utf8.graphemes of a string"),
		tostring(thrown2)
	)
end

tests["a long mixed text is cut the same each time"] = function()
	local text =
		string.rep("a\u{301}\u{1F1E9}\u{1F1EA}\u{1F468}\u{200D}\u{1F469}\r\n\u{AC00}\u{11A8}\u{915}\u{94D}\u{937}z", 50)
	local first = cut(text)
	same(first, cut(text))
	local count = 0
	for _ in string.gmatch(first, "%d+%-%d+") do
		count += 1
	end
	same(count, 50 * 7)
	-- The last byte of the last cluster is the last of the text.
	assert(string.find(first, `-{#text}$`), first)
end

return tests
