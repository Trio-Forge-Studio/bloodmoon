-- Compiled with roblox-ts v3.0.0-dev-d850993
-- `!` in the middle of an optional chain: what follows it is skipped with the rest.
local index = 0
local function test()
	local _a = node
	if _a ~= nil then
		_a = _a.next.value
	end
	local a = _a
	local _b = node
	if _b ~= nil then
		local _exp = _b.list
		local _original = index
		index += 1
		_b = _exp[_original + 1]
	end
	local b = _b
	local _c = node
	if _c ~= nil then
		_c = _c:read().value
	end
	local c = _c
	local _d = node
	if _d ~= nil then
		_d = _d.next.next.next
		if _d ~= nil then
			_d = _d.value
		end
	end
	local d = _d
	local _result = node
	if _result ~= nil then
		_result = _result.next
	end
	local e = _result.value
	local _result_1 = node
	if _result_1 ~= nil then
		_result_1 = _result_1.next
	end
	local f = _result_1
	local _g = node.next
	if _g ~= nil then
		_g = _g.value
	end
	local g = _g
	local _result_2 = sure
	if _result_2 ~= nil then
		_result_2 = _result_2.next.value
	end
	local h = _result_2 + 1
	local _i = node
	if _i ~= nil then
		_i = #_i.next.text
	end
	local i = _i
	local _result_3 = node
	if _result_3 ~= nil then
		_result_3 = _result_3.next:read()
	end
	return { a, b, c, d, e, f.value, g, h, i }
end
local function empty(a, b, c, d)
	return { not (a ~= "" and a), not b, not (c ~= "" and c), not (d ~= "" and d) }
end
return {
	test = test,
	empty = empty,
}
