-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- The promises that `all` no longer needs because one failed, and those that lose in `race` or `any`: they go on in JavaScript, and
-- are cancelled here where nothing else waits for them yet.
-- A promise that is open until `finish` is called.
local function open()
	local finish
	local promise = TS.Promise.new(function(resolve)
		finish = function()
			return resolve(42)
		end
		return finish
	end)
	return {
		promise = promise,
		finish = finish,
	}
end
local valueOf = TS.async(function(promise)
	local _exitType, _returns = TS.try(function()
		return TS.TRY_RETURN, table.pack(`{TS.await(promise)}`)
	end, function()
		return TS.TRY_RETURN, table.pack("lost")
	end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
end)
local all = TS.async(function()
	local _binding = open()
	local promise = _binding.promise
	local finish = _binding.finish
	TS.try(function()
		TS.await(TS.Promise.all({ promise, TS.Promise.reject("bad") }))
	end, function() end)
	finish()
	return valueOf(promise)
end)
local race = TS.async(function()
	local _binding = open()
	local promise = _binding.promise
	local finish = _binding.finish
	TS.await(TS.Promise.race({ promise, TS.Promise.resolve(1) }))
	finish()
	return valueOf(promise)
end)
local any = TS.async(function()
	local _binding = open()
	local promise = _binding.promise
	local finish = _binding.finish
	TS.await(TS.Promise.any({ promise, TS.Promise.resolve(1) }))
	finish()
	return valueOf(promise)
end)
local thenInside = TS.async(function()
	local _binding = open()
	local promise = _binding.promise
	local finish = _binding.finish
	TS.try(function()
		TS.await(TS.Promise.all({ promise:andThen(function(n)
			return n
		end), TS.Promise.reject("bad") }))
	end, function() end)
	finish()
	return valueOf(promise)
end)
-- What keeps one: a `then` before, or `allSettled`.
local keptForAll = TS.async(function()
	local _binding = open()
	local promise = _binding.promise
	local finish = _binding.finish
	local kept = promise:andThen(function(n)
		return n
	end)
	TS.try(function()
		TS.await(TS.Promise.all({ promise, TS.Promise.reject("bad") }))
	end, function() end)
	finish()
	return `{TS.await(valueOf(kept))} {TS.await(valueOf(promise))}`
end)
local keptForRace = TS.async(function()
	local _binding = open()
	local promise = _binding.promise
	local finish = _binding.finish
	local kept = promise:andThen(function(n)
		return n
	end)
	TS.await(TS.Promise.race({ promise, TS.Promise.resolve(1) }))
	finish()
	return `{TS.await(valueOf(kept))} {TS.await(valueOf(promise))}`
end)
local settled = TS.async(function()
	local _binding = open()
	local promise = _binding.promise
	local finish = _binding.finish
	local both = TS.Promise.allSettled({ promise, TS.Promise.reject("bad") })
	finish()
	TS.await(both)
	return valueOf(promise)
end)
return {
	all = all,
	race = race,
	any = any,
	thenInside = thenInside,
	keptForAll = keptForAll,
	keptForRace = keptForRace,
	settled = settled,
}
