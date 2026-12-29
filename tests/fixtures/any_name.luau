-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local exports = {}
-- Names that Luau keeps for itself, that it has no letters for, or that the Luau of the compiler uses. A variable of
-- such a name goes by another one, and a field or an export by its own.
-- ---- Loops and `catch` ----
-- The compiler writes `string.sub` for `text.sub`, and roblox-ts then asks the loop's own variable for it.
for string_1 = 0, 1 do
	print(string.sub("abc", string_1 + 1, string_1 + 1))
end
for _1, table_1 in { { 2, 1 }, { 4, 3 } } do
	table.sort(table_1)
	print(table.concat(table_1, ","))
end
for _1, _binding in { { 1.5, "a" }, { 2.5, "b" } } do
	local math_1 = _binding[1]
	local next_1 = _binding[2]
	print(math_1, #next_1, string.upper(next_1))
end
for type_1, end_1 in {
	door = 1,
} do
	print(type_1, end_1, typeof(end_1), type(type_1) == "string")
end
do
	local _string = 0
	local _tostring = 1
	local _shouldIncrement = false
	while true do
		local string_1 = _string
		local tostring_1 = _tostring
		if _shouldIncrement then
			string_1 += tostring_1
		else
			_shouldIncrement = true
		end
		if not (string_1 < 4) then
			break
		end
		if string_1 == 1 then
			tostring_1 = 2
		end
		print(string_1, `{string_1}`, function()
			return string_1
		end)
		_string = string_1
		_tostring = tostring_1
	end
end
local _success, _error = pcall(function()
	error({
		why = "one",
	})
end)
if not _success then
	local string_1 = _error
	print(string_1.why, string.sub("abc", 2, 2))
end
local _success_1, _error_1 = pcall(function()
	error({ "two" })
end)
if not _success_1 then
	local error_1 = _error_1
	local _success_2, _error_2 = pcall(function()
		error({
			again = error_1,
		})
	end)
	if not _success_2 then
		local pcall_1 = _error_2
		print(error_1[1], pcall_1.again[1])
	end
end
-- ---- What is taken apart ----
local function span()
	return {
		["end"] = 3,
		["then"] = "later",
		["$x"] = 4,
		["nil"] = {
			["until"] = 5,
		},
	}
end
local _binding = span()
local end_1 = _binding["end"]
local _rest = {}
for _key, _value in _binding do
	if _key ~= "end" then
		_rest[_key] = _value
	end
end
local rest = _rest
print(end_1, rest["then"], rest["$x"])
local _binding_1 = {}
local then_1 = _binding_1["then"]
if then_1 == nil then
	then_1 = "never"
end
local local_1 = _binding_1["$x"]
local _binding_2 = _binding_1["nil"]
if _binding_2 == nil then
	_binding_2 = {
		["until"] = 0,
	}
end
local until_1 = _binding_2["until"]
print(then_1, local_1, until_1)
local _binding_3 = span()
local _binding_4 = _binding_3["then"]
if _binding_4 == nil then
	_binding_4 = "never"
end
then_1 = _binding_4
local _binding_5 = _binding_3["$x"]
if _binding_5 == nil then
	_binding_5 = 7
end
local_1 = _binding_5
print(then_1, local_1)
local _binding_6 = {}
local _binding_7 = _binding_6["then"]
if _binding_7 == nil then
	_binding_7 = "never"
end
then_1 = _binding_7
local _binding_8 = _binding_6["nil"]
if _binding_8 == nil then
	_binding_8 = {
		["until"] = 1,
	}
end
until_1 = _binding_8["until"]
print(then_1, until_1)
local or_1 = 9
local_1 = ({})["$x"]
if local_1 == nil then
	local_1 = or_1
end
print(local_1)
do
	local end_1
	local not_1 = 2
	end_1 = span()["end"]
	print(end_1)
	end_1 = ({})["end"]
	if end_1 == nil then
		end_1 = 1
	end
	print(end_1)
	end_1 = ({})["end"]
	if end_1 == nil then
		end_1 = not_1
	end
	print(end_1, not_1)
	end_1, not_1 = not_1, end_1
	print(end_1, not_1)
	print(({
		["end"] = end_1,
		["not"] = not_1,
	})["end"], ({
		["end"] = end_1,
	})["end"])
end
print(end_1)
-- ---- Functions ----
local function repeated(end_1, then_1, _param, ...)
	if end_1 == nil then
		end_1 = 2
	end
	if then_1 == nil then
		then_1 = end_1 * 2
	end
	if _param == nil then
		_param = {}
	end
	local nil_1 = _param["nil"]
	if nil_1 == nil then
		nil_1 = then_1
	end
	local local_1 = { ... }
	return { end_1, then_1, nil_1, #local_1 }
end
print(table.concat(repeated(), ","), table.concat(repeated(5), ","), table.concat(repeated(1, 2, {
	["nil"] = 3,
}, 4, 5), ","))
local function elseif_1(repeat_1)
	return if repeat_1 <= 1 then 1 else repeat_1 * elseif_1(repeat_1 - 1)
end
print(elseif_1(5))
local function function_(self_1)
	return TS.generator(function()
		do
			local and_1 = 0
			local _shouldIncrement = false
			while true do
				if _shouldIncrement then
					and_1 += 1
				else
					_shouldIncrement = true
				end
				if not (and_1 < self_1) then
					break
				end
				coroutine.yield(and_1)
			end
		end
	end)
end
for _result in function_(2).next do
	if _result.done then
		break
	end
	local nil_1 = _result.value
	print(nil_1)
end
local select_1
local function later()
	return select_1(2)
end
function select_1(unpack_1)
	return unpack_1 + 1
end
print(later(), select_1(4))
local counted = (function()
	local until_1 = 0
	local next_1 = function()
		until_1 += 1
		return until_1
	end
	return {
		next = next_1,
		["until"] = function()
			return until_1
		end,
	}
end)()
counted.next()
counted.next()
print(counted["until"]())
local waits = TS.async(function(end_1, until_1)
	print(end_1)
	end_1 += TS.await(until_1)
	return end_1
end)
waits(1, TS.Promise.resolve(1))
-- ---- Classes ----
local nil_1
do
	nil_1 = setmetatable({}, {
		__tostring = function()
			return "nil"
		end,
	})
	nil_1.__index = nil_1
	function nil_1.new(...)
		local self = setmetatable({}, nil_1)
		return self:constructor(...) or self
	end
	function nil_1:constructor(end_1, then_1)
		self["end"] = end_1
		self.next = then_1
	end
	function nil_1:last()
		return if self.next == nil then self else self.next:last()
	end
	function nil_1:copy()
		return nil_1.new(self["end"] + nil_1["until"])
	end
	nil_1["until"] = 1
	nil_1.own = function()
		return nil_1["until"]
	end
end
local list = nil_1.new(1, nil_1.new(2))
print(list:last()["end"], list:copy()["end"], nil_1.own(), TS.instanceof(list, nil_1))
local repeat_1
do
	local super = nil_1
	repeat_1 = setmetatable({}, {
		__tostring = function()
			return "repeat"
		end,
		__index = super,
	})
	repeat_1.__index = repeat_1
	function repeat_1.new(...)
		local self = setmetatable({}, repeat_1)
		return self:constructor(...) or self
	end
	function repeat_1:constructor(...)
		super.constructor(self, ...)
	end
	function repeat_1:copy()
		return repeat_1.new(super.copy(self)["end"] * 10)
	end
end
print(repeat_1.new(1):copy()["end"])
local _class
do
	local exports_1 = setmetatable({}, {
		__tostring = function()
			return "exports"
		end,
	})
	exports_1.__index = exports_1
	function exports_1.new(...)
		local self = setmetatable({}, exports_1)
		return self:constructor(...) or self
	end
	function exports_1:constructor()
		self.name = "made"
	end
	function exports_1:of()
		return exports_1.new()
	end
	_class = exports_1
end
local made = _class
print(made:of().name)
local elsewhere = 10
local Fields
do
	Fields = setmetatable({}, {
		__tostring = function()
			return "Fields"
		end,
	})
	Fields.__index = Fields
	function Fields.new(...)
		local self = setmetatable({}, Fields)
		return self:constructor(...) or self
	end
	function Fields:constructor(or_2, end_2, elsewhere_1)
		local _condition = end_1
		if _condition == nil then
			_condition = 0
		end
		self.value = or_1 + _condition
		self.own = elsewhere
		print(or_2, end_2, elsewhere_1)
	end
end
print(Fields.new(1, 2, 3).value, Fields.new(1, 2, 3).own)
-- ---- The program's own, and Luau's ----
do
	local string_1 = function(value)
		return `own {value}`
	end
	local text = "some text"
	print(string_1(1), string.sub(text, 1, 4), string.upper(text), #string.split("a,b", ","))
end
print(string.format("%d", 3), math.max(1, 2))
do
	local math_1 = {
		max = function(a, b)
			return a - b
		end,
	}
	local tostring_1 = "none"
	local game_1 = 1
	print(math_1.max(5, 3), `{game_1}`, tostring_1)
	local setmetatable_1 = 2
	local Inside
	do
		Inside = setmetatable({}, {
			__tostring = function()
				return "Inside"
			end,
		})
		Inside.__index = Inside
		function Inside.new(...)
			local self = setmetatable({}, Inside)
			return self:constructor(...) or self
		end
		function Inside:constructor()
			self.value = setmetatable_1
		end
	end
	print(Inside.new().value)
end
local table_1 = { 1, 2, 3 }
table.insert(table_1, 4)
local _arg0 = function(type_1)
	return type_1 * 2
end
-- ▼ ReadonlyArray.map ▼
local _newValue = table.create(#table_1)
for _k, _v in table_1 do
	_newValue[_k] = _arg0(_v, _k - 1, table_1)
end
-- ▲ ReadonlyArray.map ▲
local _exp = table.concat(_newValue, ",")
local _array = {}
local _length = #_array
local _table_1Length = #table_1
table.move(table_1, 1, _table_1Length, _length + 1, _array)
_length += _table_1Length
_array[_length + 1] = 5
print(_exp, #_array)
-- ---- Names that come out alike ----
local _x_2 = 1
local _x = 2
local _x_1 = 3
local _x_3 = 4
local ex__1 = 5
local __1 = 6
local _ = 7
local __2 = 3.14
local ___1 = "name"
print(_x_2, _x, _x_1, _x_3, ex__1, __1, _, __2, ___1)
do
	local _x_2 = 8
	local end_1 = 9
	print(_x_2, end_1, (function()
		return _x_2 + end_1
	end)())
	local _y_1 = ({
		x = 10,
	}).x
	print(_y_1)
end
print(_x_2, end_1)
local optional = {
	["$x"] = nil,
}
local _deep_1 = function(at)
	return if at > 1 then span() else nil
end
local _result = _deep_1(2)
if _result ~= nil then
	_result = _result["nil"]
	if _result ~= nil then
		_result = _result["until"]
	end
end
local _result_1 = _deep_1(1)
if _result_1 ~= nil then
	_result_1 = _result_1["end"]
end
local _result_2 = optional["$x"]
if _result_2 ~= nil then
	_result_2 = _result_2["end"]
end
print(_result, _result_1, _result_2)
local _count_1 = 0
local _original = _count_1
_count_1 += 1
local _original_1 = _count_1
_count_1 += 1
_count_1 += 2
print(_original + _original_1, _count_1, _count_1)
for _i_1 = 0, 1 do
	local kept = function()
		return _i_1
	end
	local _exp_1 = { 1, 2 }
	local _arg0_1 = function(end_1)
		return end_1 + kept()
	end
	-- ▼ ReadonlyArray.map ▼
	local _newValue_1 = table.create(#_exp_1)
	for _k, _v in _exp_1 do
		_newValue_1[_k] = _arg0_1(_v, _k - 1, _exp_1)
	end
	-- ▲ ReadonlyArray.map ▲
	local inner = _newValue_1
	print(table.concat(inner, ","))
end
-- ---- `switch` ----
local function chosen(kind)
	repeat
		local _fallthrough = false
		local end_1
		if kind == 0 then
			end_1 = 1
			local then_1 = function()
				return end_1
			end
			end_1 += 1
			print(then_1())
			_fallthrough = true
		end
		if _fallthrough or kind == 1 then
			if kind == 0 then
				end_1 = 5
				print(end_1)
			end
			return kind
		end
		local function nil_1()
			return "nothing"
		end
		return nil_1()
	until true
end
print(chosen(0), chosen(1), chosen(2))
-- ---- Enums and namespaces ----
local and_1
do
	local _inverse = {}
	and_1 = setmetatable({}, {
		__index = _inverse,
	})
	and_1["nil"] = 0
	_inverse[0] = "nil"
	and_1["end"] = 5
	_inverse[5] = "end"
	and_1["$x"] = "text"
end
print(and_1["nil"], and_1["end"], and_1["$x"], and_1[5])
local until_ = {}
do
	local _container = until_
	local end_1 = 1
	_container["end"] = end_1
	_container["then"] = 2
	local function local_1(nil_1)
		return nil_1 + end_1 + _container["then"]
	end
	_container["local"] = local_1
	local not_1
	do
		local _inverse = {}
		not_1 = setmetatable({}, {
			__index = _inverse,
		})
		not_1.yes = 0
		_inverse[0] = "yes"
	end
	_container["not"] = not_1
	local _deep_1 = {}
	do
		local _container_1 = _deep_1
		local type_1 = "deep"
		_container_1.type = type_1
	end
	_container["$deep"] = _deep_1
	local error_1
	do
		error_1 = setmetatable({}, {
			__tostring = function()
				return "error"
			end,
		})
		error_1.__index = error_1
		function error_1.new(...)
			local self = setmetatable({}, error_1)
			return self:constructor(...) or self
		end
		function error_1:constructor()
			self.value = _container["then"]
		end
	end
	_container.error = error_1
	_container["then"] += 1
end
print(until_["end"], until_["then"], until_["local"](1), until_["not"].yes, until_["$deep"].type, until_.error.new().value)
local string_ = {}
do
	local _container = string_
	local table_1 = {}
	do
		local _container_1 = table_1
		local next_1 = 1
		_container_1.next = next_1
	end
	_container.table = table_1
end
local type_ = string_.table
print(type_.next)
local _space_1
local _space_1 = {}
do
	local _container = _space_1
	local of = function()
		return _space_1.value
	end
	_container.of = of
	local value = 3
	_container.value = value
end
print(_space_1.of())
-- ---- Exports ----
exports.nilled = 1
exports.pairs = 2
local ipairs_1 = 3
local function getmetatable_1(self_1)
	local _exp_1 = exports
	_exp_1.pairs += self_1
	return exports.pairs
end
local _Exported_1
do
	_Exported_1 = setmetatable({}, {
		__tostring = function()
			return "$Exported"
		end,
	})
	_Exported_1.__index = _Exported_1
	function _Exported_1.new(...)
		local self = setmetatable({}, _Exported_1)
		return self:constructor(...) or self
	end
	function _Exported_1:constructor()
		self.value = exports.pairs
	end
end
local while_
do
	local _inverse = {}
	while_ = setmetatable({}, {
		__index = _inverse,
	})
	while_.a = 0
	_inverse[0] = "a"
end
local TS_1 = 4
local _binding_9 = span()
local _given_1 = _binding_9["$x"]
local thenGiven = _binding_9["then"]
print(getmetatable_1(3), exports.pairs, _Exported_1.new().value, exports.nilled)
exports.pairs = ({})["end"]
if exports.pairs == nil then
	exports.pairs = TS_1
end
print(exports.pairs)
local default = nil_1
exports.getmetatable = getmetatable_1
exports.ipairs = ipairs_1
exports["$Exported"] = _Exported_1
exports.while_ = while_
exports.other = TS_1
exports["and"] = elseif_1
exports["a name"] = repeat_1
exports["éx"] = _x_3
exports["$given"] = _given_1
exports.thenGiven = thenGiven
exports.default = default
return exports
