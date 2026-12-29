-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- What a `catch` gets is what was thrown, also behind a `finally`, an `await` and a generator.
local function text()
	local _success, _error = pcall(function()
		error("no", 0)
	end)
	if not _success then
		local e = _error
		print(e == "no", e)
	end
end
local function digits()
	local _success, _error = pcall(function()
		error(12, 0)
	end)
	if not _success then
		local e = _error
		print(e == 12, e)
	end
end
local function twice()
	local _success, _error = pcall(function()
		local _success_1, _error_1 = pcall(function()
			error("deep", 0)
		end)
		if not _success_1 then
			local e = _error_1
			error(e, 0)
		end
	end)
	if not _success then
		local e = _error
		print(e)
	end
end
local function cleaned(fails)
	local _success, _left, _value = pcall(function()
		local _success_1, _left_1, _value_1 = xpcall(function()
			if fails then
				error("cleaned", 0)
			end
			return true, "kept"
		end, TS.keep)
		local _thrown = not _success_1 and TS.kept(_left_1)
		print("finally")
		if not _success_1 then
			error(TS.rethrown(_left_1, _thrown), 0)
		elseif _left_1 then
			return true, _value_1
		end
	end)
	if not _success then
		local e = _left
		return e
	elseif _left then
		return _value
	end
end
local function again(value)
	local _success, _error = pcall(function()
		local _success_1, _error_1 = pcall(function()
			error(value, 0)
		end)
		local _thrown
		if not _success_1 then
			_success_1, _error_1 = xpcall(function(e)
				error(e, 0)
			end, TS.keep, _error_1)
			_thrown = not _success_1 and TS.kept(_error_1)
		end
		print("finally", value)
		if not _success_1 then
			error(TS.rethrown(_error_1, _thrown), 0)
		end
	end)
	if not _success then
		local e = _error
		return e == value
	end
end
local fails = TS.async(function()
	error("later", 0)
end)
local later = TS.async(function()
	local _success, _error = pcall(function()
		TS.await(fails())
	end)
	local _thrown
	if not _success then
		_success, _error = xpcall(function(e)
			print(e)
		end, TS.keep, _error)
		_thrown = not _success and TS.kept(_error)
	end
	print("done")
	if not _success then
		error(TS.rethrown(_error, _thrown), 0)
	end
end)
local function numbers()
	return TS.generator(function()
		coroutine.yield(1)
		error("generated", 0)
	end)
end
local function generated()
	local _success, _error = pcall(function()
		for _result in numbers().next do
			if _result.done then
				break
			end
			local n = _result.value
			print(n)
		end
	end)
	if not _success then
		local e = _error
		print(e)
	end
end
return {
	text = text,
	digits = digits,
	twice = twice,
	cleaned = cleaned,
	again = again,
	later = later,
	generated = generated,
}
