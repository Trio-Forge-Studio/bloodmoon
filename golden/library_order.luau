-- Compiled with roblox-ts v3.0.0-dev-d850993
-- The functions of Luau's libraries before an argument that needs statements of its own.
-- `buffer` is an interface as well, so roblox-ts takes it for any table.
local count = 0
local function buffers(b)
	local _fn = buffer.writeu16
	local _condition = at.index
	if _condition == nil then
		_condition = 65535
	end
	_fn(b, 0, _condition)
	local _fn_1 = buffer.writeu8
	local _exp = count
	local _original = count
	count += 1
	_fn_1(b, _exp, _original)
	local _fn_2 = buffer.writei8
	local _condition_1 = at.index
	if _condition_1 == nil then
		_condition_1 = 1
	end
	_fn_2(b, 0, _condition_1)
	local _fn_3 = buffer.fill
	local _exp_1 = next()
	local _condition_2 = at.index
	if _condition_2 == nil then
		_condition_2 = 1
	end
	local _original_1 = count
	count += 1
	_fn_3(b, _exp_1, _condition_2, _original_1)
	local write = buffer.writeu32
	local _condition_3 = at.index
	if _condition_3 == nil then
		_condition_3 = 2
	end
	write(b, 0, _condition_3)
	local _result
	if at.when then
		local _fn_4 = buffer.readu8
		local _condition_4 = at.index
		if _condition_4 == nil then
			_condition_4 = 3
		end
		_result = _fn_4(b, _condition_4)
	else
		_result = buffer.len(b)
	end
	local read = _result
	local _fn_4 = buffer.tostring
	local _result_1
	if at.when then
		_result_1 = b
	else
		local _fn_5 = buffer.create
		local _condition_4 = at.index
		if _condition_4 == nil then
			_condition_4 = 4
		end
		_result_1 = _fn_5(_condition_4)
	end
	local _exp_2 = _fn_4(_result_1)
	local _fn_5 = buffer.create
	local _original_2 = count
	count += 1
	return { read, _exp_2, _fn_5(_original_2) }
end
local function bufferValues()
	local _exp = buffer.create
	local _original = count
	count += 1
	local _exp_1 = buffer.len
	count += 1
	local both = { _exp, _original, _exp_1, count }
	local _object = {
		make = buffer.create,
	}
	local _left = "more"
	local _condition = at.index
	if _condition == nil then
		_condition = 1
	end
	_object[_left] = _condition
	_object.len = buffer.len
	local given = _object
	return { both, given }
end
local function others(b)
	local _condition = at.index
	if _condition == nil then
		_condition = 1
	end
	math.max(b, _condition)
	local _condition_1 = at.index
	if _condition_1 == nil then
		_condition_1 = 1
	end
	math.random(b, _condition_1)
	local _condition_2 = at.text
	if _condition_2 == nil then
		_condition_2 = "a"
	end
	local _condition_3 = at.index
	if _condition_3 == nil then
		_condition_3 = 1
	end
	string.rep(_condition_2, _condition_3)
	table.clone(at.list or {})
	local _condition_4 = at.index
	if _condition_4 == nil then
		_condition_4 = 1
	end
	bit32.band(b, _condition_4)
	local _condition_5 = at.index
	if _condition_5 == nil then
		_condition_5 = 1
	end
	utf8.char(b, _condition_5)
	local _condition_6 = at.index
	if _condition_6 == nil then
		_condition_6 = 1
	end
	task.wait(_condition_6)
	local _condition_7 = at.text
	if _condition_7 == nil then
		_condition_7 = "*t"
	end
	local _condition_8 = at.index
	if _condition_8 == nil then
		_condition_8 = 1
	end
	os.date(_condition_7, _condition_8)
	local _condition_9 = at.text
	if _condition_9 == nil then
		_condition_9 = "a"
	end
	debug.profilebegin(_condition_9)
	coroutine.wrap(if at.when then next else function()
		local _original = count
		count += 1
		return _original
	end)
	local _original = count
	count += 1
	count += 1
	return { math.abs, _original, task.wait, count }
end
return {
	buffers = buffers,
	bufferValues = bufferValues,
	others = others,
}
