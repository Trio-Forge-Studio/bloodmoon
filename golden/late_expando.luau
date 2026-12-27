-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Properties that assignments give a function under a constant key: a text, a number, a member of an
-- enum or of an object, a symbol. Luau cannot index a function, so none of this is run.
local NAME = "size"
local PLACE = 1
local BELOW = -2
local KEYS = {
	deep = "deep",
	more = {
		inner = "inner",
	},
}
local Kind
do
	local _inverse = {}
	Kind = setmetatable({}, {
		__index = _inverse,
	})
	Kind.Small = 0
	_inverse[0] = "Small"
	Kind.Big = "big"
end
local Words = {}
do
	local _container = Words
	local word = "word"
	_container.word = word
end
local function box(n)
	return n * box[NAME] + box.size + box[PLACE]
end
print(box[NAME], box.size)
box[NAME] = 2
box[PLACE] = 3
box[BELOW] = "below"
box[KEYS.deep] = "d"
box[KEYS.more.inner] = #{ 1, 2 }
box[Kind.Small] = "small"
box[Kind.Big] = true
box[4] = "first"
box["hidden text"] = "text"
box[Words.word] = 1
box[mark] = {}
local _exp = box[mark]
local _arg0 = box[1]
local _arg1 = box.word
-- ▼ Array.push ▼
table.insert(_exp, _arg0)
table.insert(_exp, _arg1)
-- ▲ Array.push ▲
-- Several assignments to one property, spelled out or not.
local label
label = function()
	return `{label[NAME]}{label.size}`
end
label[NAME] = "s"
label.size = 1
label.color = "red"
label[NAME] = 2
label[NAME] += 1
label.size += 1
if type(label[NAME]) == "number" then
	label[NAME] = 3
end
-- What it is given may be a function that has a name, an object of a class or a cast.
local area = function(w, h)
	return w * h
end
local written
written = function()
	return written[Kind.Big](2, 3)
end
written[Kind.Big] = area
written[KEYS.deep] = {
	a = 1,
}
written.size2 = 1
written[NAME] = written.size2
written.big(1, 2)
-- One that a variable holds has them too, but not those that are spelled out.
local changes = function()
	return 1
end
changes[NAME] = 1
print(changes.size)
-- What is written for the constant says what they are.
local TAG = "tag"
local LIST = "list"
local DONE = "onDone"
local tagged
tagged = function()
	return tagged.tag
end
tagged[TAG] = "a"
tagged[LIST] = {}
tagged[DONE] = function(after)
	return after(3)
end
local function holder(value)
	local inner
	inner = function()
		return inner[NAME]
	end
	inner[NAME] = value
	do
		local NAME = "other"
		inner[NAME] = #{ value }
	end
	return inner
end
local Space = {}
do
	local _container = Space
	local function inside()
	end
	_container.inside = inside
	inside[NAME] = 5
	local near = "here"
	_container.near = near
	local arrow = function()
		return 1
	end
	_container.arrow = arrow
	arrow[near] = arrow()
end
local function read()
	local out = {}
	local key = "color"
	local _arg0_1 = box.deep
	local _arg1_1 = box.big
	local _arg2 = box.inner
	local _arg3 = box.size + 1
	local _arg4 = box[0]
	local _arg5 = box[4]
	local _arg6 = box["hidden text"]
	local _arg7 = label[key]
	-- ▼ Array.push ▼
	table.insert(out, _arg0_1)
	table.insert(out, _arg1_1)
	table.insert(out, _arg2)
	table.insert(out, _arg3)
	table.insert(out, _arg4)
	table.insert(out, _arg5)
	table.insert(out, _arg6)
	table.insert(out, _arg7)
	-- ▲ Array.push ▲
	local _arg0_2 = #holder("x")[NAME]
	local _arg1_2 = holder(1).size + holder(1).other
	-- ▼ Array.push ▼
	table.insert(out, _arg0_2)
	table.insert(out, _arg1_2)
	-- ▲ Array.push ▲
	local _arg0_3 = Space.inside.size
	local _arg1_3 = Space.arrow[Space.near] + Space.arrow.here
	-- ▼ Array.push ▼
	table.insert(out, _arg0_3)
	table.insert(out, _arg1_3)
	-- ▲ Array.push ▲
	local size = box.size
	local _key = PLACE
	local first = box[_key]
	local _rest = {}
	local _extracted = {
		size = true,
		[_key] = true,
	}
	for _key_1, _value in box do
		if not _extracted[_key_1] then
			_rest[_key_1] = _value
		end
	end
	local rest = _rest
	local sized = box
	local _arg2_1 = rest.big
	local _arg3_1 = sized.size
	local _arg4_1 = tagged()
	-- ▼ Array.push ▼
	table.insert(out, size)
	table.insert(out, first)
	table.insert(out, _arg2_1)
	table.insert(out, _arg3_1)
	table.insert(out, _arg4_1)
	-- ▲ Array.push ▲
	return out
end
return {
	box = box,
	holder = holder,
	read = read,
	label = label,
	Space = Space,
}
