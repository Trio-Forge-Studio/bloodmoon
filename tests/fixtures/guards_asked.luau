-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Guards nobody wrote, used before and after they are written, and what the literal of a large union leaves.
local isWords
local function before(value)
	return if isWords(value) then tostring(#value) .. string.upper(value) else #value
end
function isWords(value)
	return type(value) == "string"
end
local function after(value)
	if not isWords(value) then
		return value[1] + 1
	end
	return value .. tostring(1)
end
local function chosen(all)
	local _arg0 = function(x)
		return type(x) == "string"
	end
	-- ▼ ReadonlyArray.filter ▼
	local _newValue = {}
	local _length = 0
	for _k, _v in all do
		if _arg0(_v, _k - 1, all) == true then
			_length += 1
			_newValue[_length] = _v
		end
	end
	-- ▲ ReadonlyArray.filter ▲
	local texts = _newValue
	local _arg0_1 = function(x)
		return not (type(x) == "string")
	end
	-- ▼ ReadonlyArray.filter ▼
	local _newValue_1 = {}
	local _length_1 = 0
	for _k, _v in all do
		if _arg0_1(_v, _k - 1, all) == true then
			_length_1 += 1
			_newValue_1[_length_1] = _v
		end
	end
	-- ▲ ReadonlyArray.filter ▲
	local there = _newValue_1
	return { #texts, texts[1] .. "!", #there }
end
local isWordsToo
local function through(value)
	local _result
	if isWordsToo(value) then
		_result = value .. value
	else
		local _arg0 = function(x)
			return x + 1
		end
		-- ▼ ReadonlyArray.map ▼
		local _newValue = table.create(#value)
		for _k, _v in value do
			_newValue[_k] = _arg0(_v, _k - 1, value)
		end
		-- ▲ ReadonlyArray.map ▲
		_result = #_newValue
	end
	return _result
end
isWordsToo = function(value)
	return isWords(value)
end
local function there(value)
	return value ~= nil
end
local function generic(value, list)
	return (if there(value) then #value else 0) + (if there(list) then #list else 0)
end
local Tester
do
	Tester = setmetatable({}, {
		__tostring = function()
			return "Tester"
		end,
	})
	Tester.__index = Tester
	function Tester.new(...)
		local self = setmetatable({}, Tester)
		return self:constructor(...) or self
	end
	function Tester:constructor()
	end
	function Tester:has(value)
		return value.words ~= nil
	end
end
local function byMethod(value)
	return if Tester.new():has(value) then #value.words else #value.list
end
local function isB(value)
	return value.kind == "b"
end
local function byKey(value)
	if isB(value) then
		return { value.kind, #value.held }
	end
	return { "other", 0 }
end
return {
	before = before,
	after = after,
	chosen = chosen,
	through = through,
	generic = generic,
	byMethod = byMethod,
	byKey = byKey,
}
