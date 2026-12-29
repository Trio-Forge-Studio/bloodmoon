-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- What a `catch` gets is what was thrown, also behind a `finally`, an `await` and a generator.
local function text()
	TS.try(function()
		error("no")
	end, function(e)
		print(e == "no", e)
	end)
end
local function digits()
	TS.try(function()
		error(12)
	end, function(e)
		print(e == 12, e)
	end)
end
local function twice()
	TS.try(function()
		TS.try(function()
			error("deep")
		end, function(e)
			error(e)
		end)
	end, function(e)
		print(e)
	end)
end
local function cleaned(fails)
	local _exitType, _returns = TS.try(function()
		local _exitType_1, _returns_1 = TS.try(function()
			if fails then
				error("cleaned")
			end
			return TS.TRY_RETURN, table.pack("kept")
		end, nil, function()
			print("finally")
		end)
		if _exitType_1 then
			return _exitType_1, _returns_1
		end
	end, function(e)
		return TS.TRY_RETURN, table.pack(e)
	end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
end
local function again(value)
	local _exitType, _returns = TS.try(function()
		TS.try(function()
			error(value)
		end, function(e)
			error(e)
		end, function()
			print("finally", value)
		end)
	end, function(e)
		return TS.TRY_RETURN, table.pack(e == value)
	end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
end
local fails = TS.async(function()
	error("later")
end)
local later = TS.async(function()
	TS.try(function()
		TS.await(fails())
	end, function(e)
		print(e)
	end, function()
		print("done")
	end)
end)
local function numbers()
	return TS.generator(function()
		coroutine.yield(1)
		error("generated")
	end)
end
local function generated()
	TS.try(function()
		for _result in numbers().next do
			if _result.done then
				break
			end
			local n = _result.value
			print(n)
		end
	end, function(e)
		print(e)
	end)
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
