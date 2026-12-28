-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- What is thrown is what is caught: a text gets no place in front of it, and a number stays a number, however often it is
-- thrown again on the way.
local function find(id)
	if id == "" then
		error("not found", 0)
	end
	if id == "?" then
		error(`no {id} here`, 0)
	end
	return id
end
local function count(n)
	if n < 0 then
		error(n, 0)
	end
	return n
end
local load = TS.async(function(id)
	return find(id)
end)
local show = TS.async(function(id)
	return `<{TS.await(load(id))}>`
end)
local function plain(id)
	local _exitType, _returns = TS.try(function()
		return TS.TRY_RETURN, table.pack(find(id))
	end, function(err)
		return TS.TRY_RETURN, table.pack(if err == "not found" then "none" else err)
	end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
end
-- Two calls up, and through the `finally` of another.
local function through(id)
	local seen = {}
	local inner = function()
		local _exitType, _returns = TS.try(function()
			return TS.TRY_RETURN, table.pack(find(id))
		end, nil, function()
			table.insert(seen, "closed")
		end)
		if _exitType then
			return unpack(_returns, 1, _returns.n)
		end
	end
	TS.try(function()
		table.insert(seen, inner())
	end, function(err)
		table.insert(seen, if err ~= "not found" then "another" else "none")
	end)
	return table.concat(seen, " ")
end
local awaited = TS.async(function(id)
	local _exitType, _returns = TS.try(function()
		return TS.TRY_RETURN, table.pack(TS.await(show(id)))
	end, function(err)
		if err ~= "not found" then
			error(err, 0)
		end
		return TS.TRY_RETURN, table.pack("none")
	end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
end)
local function numbers(n)
	local _exitType, _returns = TS.try(function()
		return TS.TRY_RETURN, table.pack(count(n))
	end, function(err)
		return TS.TRY_RETURN, table.pack(if err == -1 then "minus one" elseif type(err) == "number" then err + 1 else "a text")
	end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
end
local function again(id)
	local tries = 0
	local _exitType, _returns = TS.try(function()
		local _exitType_1, _returns_1 = TS.try(function()
			return TS.TRY_RETURN, table.pack(find(id))
		end, function(err)
			tries += 1
			error(err, 0)
		end, function()
			tries += 1
		end)
		if _exitType_1 then
			return _exitType_1, _returns_1
		end
	end, function(err)
		return TS.TRY_RETURN, table.pack(`{tries} {err}`)
	end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
end
local function changed(id)
	local _exitType, _returns = TS.try(function()
		local _exitType_1, _returns_1 = TS.try(function()
			return TS.TRY_RETURN, table.pack(find(id))
		end, function(err)
			error(`{err}!`, 0)
		end)
		if _exitType_1 then
			return _exitType_1, _returns_1
		end
	end, function(err)
		return TS.TRY_RETURN, table.pack(err)
	end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
end
local function steps(id)
	return TS.generator(function()
		coroutine.yield(1)
		coroutine.yield(#find(id))
	end)
end
local function generated(id)
	local sum = 0
	local _exitType, _returns = TS.try(function()
		for _result in steps(id).next do
			if _result.done then
				break
			end
			local n = _result.value
			sum += n
		end
	end, function(err)
		return TS.TRY_RETURN, table.pack(`{sum} {err}`)
	end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
	return `{sum}`
end
-- Of these only what can be a text or a number is written otherwise than before.
local function kinds(which, any, bare)
	local _exitType, _returns = TS.try(function()
		if which == 0 then
			error(nil)
		end
		if which == 1 then
			error(which == 1)
		end
		if which == 2 then
			error({
				why = "an object",
			})
		end
		if which == 3 then
			error(any, 0)
		end
		if which == 4 then
			error(bare, 0)
		end
		error(if which > 5 then "a text" else nil, 0)
	end, function(err)
		return TS.TRY_RETURN, table.pack(if err == nil then "nothing" else err)
	end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
end
local function generic(some, text, object, which)
	local _exitType, _returns = TS.try(function()
		if which == 0 then
			error(some, 0)
		end
		if which == 1 then
			error(text, 0)
		end
		error(object)
	end, function(err)
		return TS.TRY_RETURN, table.pack(err)
	end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
end
return {
	plain = plain,
	through = through,
	awaited = awaited,
	numbers = numbers,
	again = again,
	changed = changed,
	generated = generated,
	kinds = kinds,
	generic = generic,
}
