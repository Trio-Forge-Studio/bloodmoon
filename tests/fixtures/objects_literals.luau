-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Names worked out while running, and what reads them back.
local function keys(k, i)
	local byString = {
		[k] = 1,
		b = 2,
	}
	local byNumber = {
		[i] = "a",
		[2] = "b",
		c = true,
	}
	local made = {
		[k] = 1,
		["x" .. k] = 2,
		y = 3,
	}
	local list = {
		[1] = "one",
		[2] = "two",
		[i] = "i",
	}
	return { byString[k] + 1, #byNumber[i], made[k], made.y, #list[1], byNumber[2], byNumber.c }
end
local n = 0
local _object = {}
local _left = "first"
local _original = n
n += 1
_object[_left] = _original
local _original_1 = n
n += 1
local _left_1 = _original_1
_object[_left_1] = n
n += 1
_object[n] = function(self, x)
	return self:twice(x)
end
function _object:twice(x)
	return x * 2
end
_object[`k{n}`] = function()
	return n
end
local counted = _object
-- A method after a spread, by name, by an odd name and by one worked out.
local base = {
	a = 1,
	b = "b",
}
local _object_1 = table.clone(base)
setmetatable(_object_1, nil)
function _object_1:plain()
	return self.a
end
_object_1["odd name"] = function(self)
	return self.b
end
_object_1[n] = function(self)
	return n
end
_object_1.free = function()
	return 1
end
local methods = _object_1
-- What may not be there is only copied when it is.
local give
local function maybe(one, two, three, four, five)
	local _object_2 = {
		a = "",
	}
	if one then
		for _k, _v in one do
			_object_2[_k] = _v
		end
	end
	if two ~= "" and two then
		for _k, _v in two do
			_object_2[_k] = _v
		end
	end
	if three ~= 0 and three == three and three then
		for _k, _v in three do
			_object_2[_k] = _v
		end
	end
	if four then
		for _k, _v in four do
			_object_2[_k] = _v
		end
	end
	_object_2.last = true
	local all = _object_2
	local _object_3 = {}
	if one then
		for _k, _v in one do
			_object_3[_k] = _v
		end
	end
	local first = _object_3
	local _object_4 = {}
	if one then
		for _k, _v in one do
			_object_4[_k] = _v
		end
	end
	local _spread = give()
	if _spread then
		for _k, _v in _spread do
			_object_4[_k] = _v
		end
	end
	_object_4.z = 1
	local call = _object_4
	local _object_5 = {}
	local _spread_1 = (five ~= nil and five)
	if _spread_1 then
		for _k, _v in _spread_1 do
			_object_5[_k] = _v
		end
	end
	local _spread_2 = (n > 1 and {
		e = 1,
	})
	if _spread_2 then
		for _k, _v in _spread_2 do
			_object_5[_k] = _v
		end
	end
	local flag = _object_5
	return { all.a, all.b, all.c, first.a, call.a, flag.d, flag.e }
end
function give()
	return nil
end
local function either(x)
	local _object_2 = table.clone(x)
	setmetatable(_object_2, nil)
	_object_2.more = 1
	local copy = _object_2
	return if copy.kind == "a" then copy.a else #copy.b
end
local function rest(x)
	local _object_2 = {}
	if type(x) == "table" then
		for _k, _v in x do
			_object_2[_k] = _v
		end
	end
	_object_2.extra = 1
	return _object_2.extra
end
return {
	keys = keys,
	maybe = maybe,
	either = either,
	rest = rest,
	counted = counted,
	methods = methods,
}
