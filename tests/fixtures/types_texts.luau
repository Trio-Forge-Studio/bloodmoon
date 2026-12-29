-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- The members that `packages/types/language/texts.d.ts` gives a text, which no project reads yet: what is used here is
-- declared as it is there. The texts are of one byte per character, where bytes and JavaScript's units are the same.
local reads = 0
local function word()
	reads += 1
	print("word")
	return "a,b"
end
local function part(value)
	print("part", value)
	return value
end
local function place(value)
	print("place", value)
	return value
end
local function show(parts)
	return `{#parts}:{table.concat(parts, "|")}`
end
local function read(text, empty)
	local length = #text
	print(#text, #empty, #"abc", length, #text)
	print(if 0 < #text then string.sub(text, 1, 1) else nil, if 2 < #text then string.sub(text, 3, 3) else nil, if 99 < #text then string.sub(text, 100, 100) else nil, nil, nil, if 0 < #empty then string.sub(empty, 1, 1) else nil)
	print((string.match(text, "^.", 1)), (string.match(text, "^.", 3)), (string.match(text, "^.", 100)), (if #text >= 1 then string.sub(text, -1, -1) else nil), (if #text >= 3 then string.sub(text, -3, -3) else nil), (if #text >= 99 then string.sub(text, -99, -99) else nil), (string.match(empty, "^.", 1)), (if #empty >= 1 then string.sub(empty, -1, -1) else nil))
	print((string.match(text, "^.", 2)), (string.match(text, "^.", 1)), (if #text >= 1 then string.sub(text, -1, -1) else nil), (TS.textAt(text, 1e10)), (TS.textAt(text, -1e10)))
	print(string.sub(text, 1, 1), string.sub(text, 100, 100), "", string.sub(text, 2, 2), string.sub(text, 1, 1), string.sub(empty, 1, 1))
end
local function asked(text, places)
	for _, i in places do
		print(i, (TS.textAt(text, i)), TS.charAt(text, i), if i >= 0 and i % 1 == 0 and i < #text then string.sub(text, i + 1, i + 1) else nil)
	end
	print((TS.textAt(text, 0 / 0)), TS.charAt(text, 0 / 0), (TS.textAt(text, math.huge)), TS.charAt(text, math.huge), (TS.textAt(text, -math.huge)), TS.charAt(text, -math.huge))
end
local function sliced(text, places)
	for _, a in places do
		print(a, TS.textSlice(text, a), TS.textSlice("", a))
		for _1, b in places do
			print(a, b, TS.textSlice(text, a, b), TS.textSlice("", a, b))
		end
	end
	print(text, string.sub(text, 1), string.sub(text, 2), string.sub(text, 4), string.sub(text, -1), string.sub(text, -9), string.sub(text, 2), string.sub(text, -1))
	print(string.sub(text, 1, 2), string.sub(text, 2, -2), string.sub(text, -2, 3), string.sub(text, -3, -2), string.sub(text, 1, 0), string.sub(text, 3, 1))
	print(string.sub(text, 1, 99), string.sub(text, 100, 100), string.sub(text, 1, -100), string.sub(text, -99, -99), string.sub(text, 2), TS.textSlice(text, nil, 2))
end
local function searched(text, parts, places)
	for _, of in parts do
		print(of, string.find(text, of, 1, true) ~= nil, (string.find(text, of, 1, true) or 0) - 1, TS.textLastIndexOf(text, of), string.sub(text, 1, #of) == of, TS.endsWith(text, of))
		for _1, i in places do
			print(of, i, string.find(text, of, math.clamp(i, 0, #text) + 1, true) ~= nil, (string.find(text, of, math.clamp(i, 0, #text) + 1, true) or 0) - 1, TS.textLastIndexOf(text, of, i), TS.startsWith(text, of, i), TS.endsWith(text, of, i))
		end
	end
	print(string.find(text, "", 1, true) ~= nil, string.find(text, "", math.clamp(99, 0, #text) + 1, true) ~= nil, (string.find(text, "", math.clamp(99, 0, #text) + 1, true) or 0) - 1, (string.find(text, "", math.clamp(2, 0, #text) + 1, true) or 0) - 1, TS.textLastIndexOf(text, ""))
	print(string.find(text, "a", 1, true) ~= nil, string.find(text, "[", 1, true) ~= nil, (string.find(text, ".", 1, true) or 0) - 1, (string.find(text, "a", 1, true) or 0) - 1, (string.find(text, "a", 100, true) or 0) - 1, (string.find(text, "a", 2, true) or 0) - 1)
	print(string.find(text, "b", 2, true) ~= nil, TS.textLastIndexOf(text, "a", -5), TS.startsWith(text, "b", 1), TS.endsWith(text, "b", 2), TS.startsWith(text, "a", 99))
	print((string.find(text, "a", math.clamp(math.huge, 0, #text) + 1, true) or 0) - 1, (string.find(text, "a", math.clamp(-math.huge, 0, #text) + 1, true) or 0) - 1, (string.find(text, "a", math.clamp(0 / 0, 0, #text) + 1, true) or 0) - 1, (string.find(text, "", math.clamp(math.huge, 0, #text) + 1, true) or 0) - 1)
	print(TS.textLastIndexOf(text, "a", math.huge), TS.textLastIndexOf(text, "a", 0 / 0), string.find("", "", math.clamp(9, 0, #"") + 1, true) ~= nil, (string.find("", "", math.clamp(9, 0, #"") + 1, true) or 0) - 1)
end
local function perhaps(text, from)
	print(string.find(text, "a", math.clamp(from or 0, 0, #text) + 1, true) ~= nil, (string.find(text, "a", math.clamp(from or 0, 0, #text) + 1, true) or 0) - 1, TS.textLastIndexOf(text, "a", from))
	print(TS.startsWith(text, "a", from), TS.endsWith(text, "a", from), TS.textSlice(text, from), TS.textSlice(text, 0, from))
end
local function parted(text, separators, counts)
	for _, by in separators do
		print(by, show(string.split(text, by)), show(string.split("", by)))
		for _1, most in counts do
			print(by, most, show(TS.split(text, by, most)))
		end
	end
	print(show(string.split(text, ",")), show(string.split(text, "")), show(string.split("", "")), show(string.split("", ",")))
	print(show(TS.split(text, ",", 0)), show(TS.split(text, ",", 2)), show(TS.split(text, ",", -1)), show(string.split(",a,,b,", ",")))
	print(show(string.split("a.b%c", ".")), show(string.split("aaa", "aa")))
end
local function replaced(text, parts, by)
	for _, of in parts do
		for _1, to in by do
			print(of, to, TS.replace(text, of, to), TS.replaceAll(text, of, to), TS.replace("", of, to), TS.replaceAll("", of, to))
		end
	end
	print(TS.replace(text, "a", "$&$&"), TS.replace(text, "a", "$$"), TS.replace(text, "a", "$`"), TS.replace(text, "a", "$'"), TS.replace(text, "a", "$1"))
	print(TS.replaceAll("a.b%c", "%", "."), TS.replaceAll("a.b%c", ".", "%"), TS.replace("abc", "", "x"), TS.replaceAll("abc", "", "-"), TS.replaceAll("", "", "-"))
end
local function replacedBy(text, of)
	local calls = 0
	local mark = function(found, index, whole)
		calls += 1
		return `[{found}@{index}/{#whole}]`
	end
	print(TS.replace(text, of, mark), calls)
	print(TS.replaceAll(text, of, mark), calls)
	print(TS.replace(text, of, function()
		return "$&"
	end), TS.replaceAll(text, of, function()
		return "$&"
	end))
end
local function trimmed(texts)
	for _, t in texts do
		print(`[{string.match(string.match(t, "^.*%S") or "", "^%s*(.*)")}]`, `[{string.match(t, "^%s*(.*)")}]`, `[{string.match(t, "^.*%S") or ""}]`)
	end
end
local function long(spaces)
	local tail = string.rep(" ", spaces) .. "x"
	local head = "x" .. string.rep(" ", spaces)
	print(#(string.match(tail, "^.*%S") or ""), string.match(string.match(tail, "^.*%S") or "", "^%s*(.*)"), #string.match(head, "^%s*(.*)"), string.match(string.match(head, "^.*%S") or "", "^%s*(.*)"), #string.match(string.match(string.rep(" ", spaces), "^.*%S") or "", "^%s*(.*)"))
end
local function padded(texts, lengths, fills)
	for _, t in texts do
		for _1, n in lengths do
			print(n, `[{TS.padStart(t, n)}]`, `[{TS.padEnd(t, n)}]`)
			for _2, fill in fills do
				print(n, fill, `[{TS.padStart(t, n, fill)}]`, `[{TS.padEnd(t, n, fill)}]`)
			end
		end
	end
end
local function cased(text, counts)
	print(string.lower(text), string.upper(text))
	for _, n in counts do
		print(n, `[{string.rep(text, n)}]`)
	end
end
local function measured(text, both)
	local sized = function(value)
		return value.length or #value
	end
	print(sized(text), sized(""), sized({ 1, 2 }), sized({
		length = 9,
	}), #both)
end
local function missing(text)
	local _result = text
	if _result ~= nil then
		_result = #_result
	end
	local _result_1 = text
	if _result_1 ~= nil then
		_result_1 = string.sub(_result_1, 2)
	end
	local _result_2 = text
	if _result_2 ~= nil then
		_result_2 = string.upper(_result_2)
	end
	local _result_3 = text
	if _result_3 ~= nil then
		_result_3 = if #_result_3 >= 1 then string.sub(_result_3, -1, -1) else nil
	end
	local _result_4 = text
	if _result_4 ~= nil then
		_result_4 = if 0 < #_result_4 then string.sub(_result_4, 1, 1) else nil
	end
	local _result_5 = text
	if _result_5 ~= nil then
		_result_5 = string.match(string.match(_result_5, "^.*%S") or "", "^%s*(.*)")
	end
	print(_result, _result_1, _result_2, _result_3, _result_4, _result_5)
end
local function once()
	local _exp = word()
	local _exp_1 = if #_exp >= 1 then string.sub(_exp, -1, -1) else nil
	local _exp_2 = word()
	local _exp_3 = if #_exp_2 >= 99 then string.sub(_exp_2, -99, -99) else nil
	word()
	print(_exp_1, _exp_3, "", string.sub(word(), 2, -2), word())
	local _exp_4 = string.match(string.match(word(), "^.*%S") or "", "^%s*(.*)")
	local _exp_5 = string.match(word(), "^.*%S") or ""
	local _exp_6 = word()
	local _arg0 = part("a")
	local _arg1 = place(0)
	local _exp_7 = string.find(_exp_6, _arg0, math.clamp(_arg1, 0, #_exp_6) + 1, true) ~= nil
	local _exp_8 = word()
	local _arg0_1 = part("b")
	local _arg1_1 = place(1)
	print(_exp_4, _exp_5, _exp_7, (string.find(_exp_8, _arg0_1, math.clamp(_arg1_1, 0, #_exp_8) + 1, true) or 0) - 1)
	print(#string.split(word(), part(",")), string.upper(word()), reads)
end
return {
	read = read,
	asked = asked,
	sliced = sliced,
	searched = searched,
	perhaps = perhaps,
	parted = parted,
	replaced = replaced,
	replacedBy = replacedBy,
	trimmed = trimmed,
	long = long,
	padded = padded,
	cased = cased,
	measured = measured,
	missing = missing,
	once = once,
}
