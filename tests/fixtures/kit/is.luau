-- Compiled with roblox-ts v3.0.0-dev-d850993
local function isItem(value)
	if typeof(value) ~= "table" then
		return false
	end
	local id = value.id
	if not (typeof(id) == "number" and id % 1 == 0 and id >= 0 and id <= 65535) then
		return false
	end
	local name = value.name
	if not (typeof(name) == "string" and #name <= 20) then
		return false
	end
	local note = value.note
	if not (note == nil or typeof(note) == "string") then
		return false
	end
	return true
end
local function isSave(value)
	if typeof(value) ~= "table" then
		return false
	end
	local coins = value.coins
	if not (typeof(coins) == "number" and coins % 1 == 0 and coins >= 0 and coins <= 65535) then
		return false
	end
	local color = value.color
	if not (color == nil or typeof(color) == "Color3") then
		return false
	end
	local first = value.first
	if first ~= nil and not isItem(first) then
		return false
	end
	local items = value.items
	if typeof(items) ~= "table" then
		return false
	end
	local count = 0
	for _ in items do
		count += 1
		if not isItem(items[count]) then
			return false
		end
	end
	local kind = value.kind
	if not (kind == "fly" or kind == "idle" or kind == "jump" or kind == "run" or kind == "swim" or kind == "walk") then
		return false
	end
	local level = value.level
	if not (typeof(level) == "number" and level % 1 == 0 and level >= 0 and level <= 255) then
		return false
	end
	if typeof(value["odd name"]) ~= "boolean" then
		return false
	end
	local owned = value.owned
	if typeof(owned) ~= "table" then
		return false
	end
	for key, item in owned do
		if typeof(key) ~= "string" then
			return false
		end
		if item ~= true then
			return false
		end
	end
	local place = value.place
	if typeof(place) ~= "table" then
		return false
	end
	local _item = place[1]
	if not (typeof(_item) == "number" and _item - _item == 0) then
		return false
	end
	local _item_1 = place[2]
	if not (typeof(_item_1) == "number" and _item_1 - _item_1 == 0) then
		return false
	end
	local _item_2 = place[3]
	if not (_item_2 == nil or typeof(_item_2) == "string") then
		return false
	end
	local prices = value.prices
	if typeof(prices) ~= "table" then
		return false
	end
	for key, item in prices do
		if typeof(key) ~= "string" then
			return false
		end
		if not (typeof(item) == "number" and item - item == 0) then
			return false
		end
	end
	local settings = value.settings
	if typeof(settings) ~= "table" then
		return false
	end
	if typeof(settings.music) ~= "boolean" then
		return false
	end
	local volume = settings.volume
	if not (typeof(volume) == "number" and volume >= 0 and volume <= 1) then
		return false
	end
	local tags = value.tags
	if typeof(tags) ~= "table" then
		return false
	end
	local count = 0
	for _ in tags do
		count += 1
		if count > 3 then
			return false
		end
		if typeof(tags[count]) ~= "string" then
			return false
		end
	end
	return true
end
local function isForm(value)
	if typeof(value) ~= "table" then
		return false
	end
	local kind = value.kind
	if kind == "box" then
		local h = value.h
		if not (typeof(h) == "number" and h - h == 0) then
			return false
		end
		local w = value.w
		if not (typeof(w) == "number" and w - w == 0) then
			return false
		end
	elseif kind == "circle" then
		local r = value.r
		if not (typeof(r) == "number" and r - r == 0) then
			return false
		end
	elseif kind == "none" then
	else
		return false
	end
	return true
end
local function isAnswer(value)
	if typeof(value) ~= "table" then
		return false
	end
	local ok = value.ok
	if ok == false then
		if typeof(value.why) ~= "string" then
			return false
		end
	elseif ok == true then
		if typeof(value.value) ~= "string" then
			return false
		end
	else
		return false
	end
	return true
end
local function isTree(value)
	if typeof(value) ~= "table" then
		return false
	end
	local left = value.left
	if left ~= nil and not isTree(left) then
		return false
	end
	local right = value.right
	if right ~= nil and not isTree(right) then
		return false
	end
	local _value = value.value
	if not (typeof(_value) == "number" and _value - _value == 0) then
		return false
	end
	return true
end
local isFolder
local function isFile(value)
	if typeof(value) ~= "table" then
		return false
	end
	local within = value.within
	if within ~= nil and not isFolder(within) then
		return false
	end
	return true
end
local function isFiles(value)
	if typeof(value) ~= "table" then
		return false
	end
	local count = 0
	for _ in value do
		count += 1
		if not isFile(value[count]) then
			return false
		end
	end
	return true
end
function isFolder(value)
	if typeof(value) ~= "table" then
		return false
	end
	if not isFiles(value.files) then
		return false
	end
	return true
end
local isJson
local function isList(value)
	if typeof(value) ~= "table" then
		return false
	end
	local count = 0
	for _ in value do
		count += 1
		if not isJson(value[count]) then
			return false
		end
	end
	return true
end
local function isMap(value)
	if typeof(value) ~= "table" then
		return false
	end
	for key, item in value do
		if typeof(key) ~= "string" then
			return false
		end
		if not isJson(item) then
			return false
		end
	end
	return true
end
function isJson(value)
	return typeof(value) == "boolean" or typeof(value) == "number" and value - value == 0 or typeof(value) == "string" or isList(value) or isMap(value)
end
local function _isList(value)
	if typeof(value) ~= "table" then
		return false
	end
	local count = 0
	for _ in value do
		count += 1
		if typeof(value[count]) ~= "string" then
			return false
		end
	end
	return true
end
local function _isList_1(value)
	if typeof(value) ~= "table" then
		return false
	end
	if typeof(value[1]) ~= "string" then
		return false
	end
	local count = 0
	for _ in value do
		count += 1
		if count > 1 then
			local item = value[count]
			if not (typeof(item) == "number" and item - item == 0) then
				return false
			end
		end
	end
	return true
end
local function _isList_2(value)
	if typeof(value) ~= "table" then
		return false
	end
	local count = 0
	for _ in value do
		count += 1
		local item = value[count]
		if not (typeof(item) == "number" and item - item == 0) then
			return false
		end
	end
	return true
end
local function isValue(value)
	return typeof(value) == "string" or _isList_2(value)
end
local function _isMap(value)
	if typeof(value) ~= "table" then
		return false
	end
	for key, item in value do
		if typeof(key) ~= "string" then
			return false
		end
		if not (typeof(item) == "number" and item - item == 0) then
			return false
		end
	end
	return true
end
local function isDeep(value)
	if typeof(value) ~= "table" then
		return false
	end
	local a = value.a
	if typeof(a) ~= "table" then
		return false
	end
	local b = a.b
	if typeof(b) ~= "table" then
		return false
	end
	local _a = b.a
	if not (typeof(_a) == "number" and _a - _a == 0) then
		return false
	end
	local c = b.c
	if not (typeof(c) == "number" and c % 1 == 0 and c >= 0 and c <= 255) then
		return false
	end
	local d = a.d
	if not (typeof(d) == "number" and d % 1 == 0 and d >= 0 and d <= 255) then
		return false
	end
	local _value = a.value
	if not (typeof(_value) == "number" and _value % 1 == 0 and _value >= 0 and _value <= 255) then
		return false
	end
	local _count = value.count
	if not (typeof(_count) == "number" and _count % 1 == 0 and _count >= 0 and _count <= 255) then
		return false
	end
	local _type = value.type
	if not (typeof(_type) == "string" and #_type <= 5) then
		return false
	end
	return true
end
-- `is<T>(value)`: small checks in place, larger ones as a function for each type.
-- A check that says no leaves nothing of a `number`, so these two are `unknown`.
local nan = 0 / 0
local huge = math.huge
-- In place.
local word = "hey"
assert(typeof(word) == "string" and #word == 3)
assert(not (typeof(word) == "number" and word - word == 0) and not (typeof(word) == "boolean") and word ~= nil and not (word == nil))
local _value = 1.5
local _condition = typeof(_value) == "number" and _value - _value == 0
if _condition then
	_condition = not (typeof(nan) == "number" and nan - nan == 0) and not (typeof(huge) == "number" and huge - huge == 0)
end
assert(_condition)
assert(typeof(nan) == "number" and typeof(huge) == "number")
local level = 200
assert(typeof(level) == "number" and level % 1 == 0 and level >= 0 and level <= 255 and not (typeof(level) == "number" and level % 1 == 0 and level >= 0 and level <= 100) and (typeof(level) == "number" and level % 1 == 0 and level >= -32768 and level <= 32767) and (typeof(level) == "number" and level >= -3.4028234663852886e+38 and level <= 3.4028234663852886e+38) and (typeof(level) == "number" and level % 1 == 0 and level >= 0 and level <= 4294967295))
local _value_1 = -0.5
local _condition_1 = typeof(_value_1) == "number" and _value_1 >= -1 and _value_1 <= 1
if _condition_1 then
	_condition_1 = not (typeof(nan) == "number" and nan >= -1 and nan <= 1)
end
assert(_condition_1)
assert((word == "hey" or word == "you") and (word == nil or typeof(word) == "string") and not (typeof(word) == "string" and #word <= 2))
assert(not (typeof(word) == "Vector3") and not (typeof(word) == "buffer") and not (typeof(word) == "EnumItem" and word.EnumType == Enum.KeyCode) and not (word == Enum.KeyCode.A or word == Enum.KeyCode.B))
assert(not (typeof(word) == "Instance" and word:IsA("BasePart")) and not (word == nil or typeof(word) == "Instance"))
local _condition_2 = typeof(Vector3.new(1, 2, 3)) == "Vector3"
if _condition_2 then
	local _value_2 = Enum.Axis.X
	_condition_2 = typeof(_value_2) == "EnumItem" and _value_2.EnumType == Enum.Axis
	if _condition_2 then
		local _value_3 = Enum.KeyCode.A
		_condition_2 = not (typeof(_value_3) == "EnumItem" and _value_3.EnumType == Enum.Axis)
	end
end
assert(_condition_2)
local _value_2 = {
	name = "a",
}
local _condition_3 = typeof(_value_2) == "table" and typeof(_value_2.name) == "string"
if _condition_3 then
	local _value_3 = {}
	_condition_3 = not (typeof(_value_3) == "table" and typeof(_value_3.name) == "string")
end
assert(_condition_3)
if not (typeof(level) == "string") then
	print("no string")
end
-- What is worked out is worked out once.
local calls = 0
local function draw()
	calls += 1
	return calls
end
local _value_3 = draw()
local _condition_4 = typeof(_value_3) == "number" and _value_3 % 1 == 0 and _value_3 >= 0 and _value_3 <= 255
if _condition_4 then
	_condition_4 = calls == 1
end
assert(_condition_4)
local good = function()
	return {
		coins = 5,
		level = 1,
		items = { {
			id = 1,
			name = "bow",
		} },
		tags = { "a", "b" },
		kind = "run",
		settings = {
			music = true,
			volume = 0.5,
		},
		prices = {
			bow = 3,
		},
		owned = {
			bow = true,
		},
		place = { 1, 2 },
		["odd name"] = false,
		more = "is allowed",
	}
end
local save = good()
assert(isSave(save) and save.coins == 5 and save.items[1].name == "bow")
local wrong = { { "coins", 65536 }, { "coins", 1.5 }, { "coins", nan }, { "coins", nil }, { "items", nil }, { "items", { {
	id = 1,
	name = "bow",
}, {
	id = 1,
} } }, { "items", {
	a = {
		id = 1,
		name = "bow",
	},
} }, { "items", { {
	id = 1,
	name = "a name of more than twenty",
} } }, { "tags", { "a", "b", "c", "d" } }, { "tags", { "a", 1 } }, { "first", {
	id = -1,
	name = "bow",
} }, { "first", 1 }, { "kind", "sit" }, { "settings", {
	music = true,
	volume = 2,
} }, { "settings", {
	volume = 1,
} }, { "prices", {
	bow = "3",
} }, { "prices", { 3 } }, { "owned", { "bow" } }, { "place", { 1 } }, { "place", { 1, 2, 3 } }, { "color", 1 }, { "odd name", nil } }
for _, _binding in wrong do
	local name = _binding[1]
	local value = _binding[2]
	local other = good()
	other[name] = value
	assert(not isSave(other), name)
end
assert(not isSave(nil) and not isSave("text") and not isSave({}))
-- The same function again.
assert(isItem({
	id = 3,
	name = "bow",
	note = "old",
}) and not isItem({
	id = 3,
	name = "bow",
	note = 3,
}))
-- Objects that a tag tells apart.
local form = {
	kind = "box",
	w = 1,
	h = 2,
}
assert(isForm(form) and form.kind == "box" and form.w == 1)
assert(isForm({
	kind = "none",
}) and not isForm({
	kind = "box",
	w = 1,
}) and not isForm({
	kind = "line",
}) and not isForm(3))
assert(isAnswer({
	ok = false,
	why = "late",
}) and not isAnswer({
	ok = true,
	why = "late",
}))
-- Types that hold themselves, and each other.
assert(isTree({
	value = 1,
	left = {
		value = 2,
	},
}) and not isTree({
	value = 1,
	left = {
		value = "2",
	},
}))
assert(isFolder({
	files = { {
		within = {
			files = {},
		},
	}, {} },
}) and not isFolder({
	files = { {
		within = {
			files = { 1 },
		},
	} },
}))
assert(isJson({
	a = { 1, "2", {
		b = true,
	} },
}) and not isJson({
	a = { 1, function()
		return 1
	end },
}) and not isJson(nil))
-- Lists and the like by themselves.
assert(_isList({}) and _isList({ "a" }) and not _isList({
	a = "b",
}) and not _isList({ "a", 1 }))
assert(_isList_1({ "a", 1, 2 }) and not _isList_1({ "a", 1, "b" }) and not _isList_1({}))
assert(isValue({ 1 }) and isValue("a") and not isValue({ "a" }))
assert(_isMap({
	a = 1,
}) and not _isMap({ 1 }))
-- A field called as one around it, and one that a program may call as something of Luau.
assert(isDeep({
	a = {
		b = {
			a = 1,
			c = 2,
		},
		d = 3,
		value = 4,
	},
	count = 5,
	type = "x",
}))
assert(not isDeep({
	a = {
		b = {
			a = 1,
			c = 2,
		},
		d = 300,
		value = 4,
	},
	count = 5,
	type = "x",
}))
local _value_4 = "a\\b"
local _condition_5 = _value_4 == "\034" or _value_4 == "\096{x}\096" or _value_4 == "a\\b" or _value_4 == "line\010break"
if _condition_5 then
	local _value_5 = "\""
	_condition_5 = _value_5 == "\034" or _value_5 == "\096{x}\096" or _value_5 == "a\\b" or _value_5 == "line\010break"
	if _condition_5 then
		local _value_6 = "line\nbreak"
		_condition_5 = _value_6 == "\034" or _value_6 == "\096{x}\096" or _value_6 == "a\\b" or _value_6 == "line\010break"
		if _condition_5 then
			local _value_7 = "`{x}`"
			_condition_5 = _value_7 == "\034" or _value_7 == "\096{x}\096" or _value_7 == "a\\b" or _value_7 == "line\010break"
			if _condition_5 then
				local _value_8 = "a\b"
				_condition_5 = not (_value_8 == "\034" or _value_8 == "\096{x}\096" or _value_8 == "a\\b" or _value_8 == "line\010break")
			end
		end
	end
end
assert(_condition_5)
local _value_5 = {
	["a\\b"] = "x",
}
assert(typeof(_value_5) == "table" and typeof(_value_5["a\\b"]) == "string")
return nil
