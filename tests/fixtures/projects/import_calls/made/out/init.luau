-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = _G[script]
local call = TS.Promise.new(function(resolve)
	resolve(TS.import(script, script, "call"))
end)
local called = TS.Promise.new(function(resolve)
	resolve(TS.import(script, script, "call"))
end):andThen(function(f)
	return f.default(1)
end)
local kept = TS.Promise.new(function(resolve)
	resolve(TS.import(script, script, "kept"))
end)
local made = TS.Promise.new(function(resolve)
	resolve(TS.import(script, script, "kept"))
end):andThen(function(k)
	return k.default.new()
end)
local size = TS.Promise.new(function(resolve)
	resolve(TS.import(script, script, "kept"))
end):andThen(function(k)
	return k.size
end)
local data = TS.Promise.new(function(resolve)
	resolve(TS.import(script, script, "data"))
end)
local one = TS.Promise.new(function(resolve)
	resolve(TS.import(script, script, "data"))
end):andThen(function(d)
	return d.one
end)
local word = TS.Promise.new(function(resolve)
	resolve(TS.import(script, script, "word"))
end)
local names = TS.Promise.new(function(resolve)
	resolve(TS.import(script, script, "names"))
end)
local plain = TS.Promise.new(function(resolve)
	resolve(TS.import(script, script, "plain"))
end)
local space = TS.Promise.new(function(resolve)
	resolve(TS.import(script, script, "space"))
end)
local five = TS.Promise.new(function(resolve)
	resolve(TS.import(script, script, "space"))
end):andThen(function(s)
	return s.five
end)
local merged = TS.Promise.new(function(resolve)
	resolve(TS.import(script, script, "merged"))
end)
local six = TS.Promise.new(function(resolve)
	resolve(TS.import(script, script, "merged"))
end):andThen(function(m)
	return m.six
end)
local all = TS.async(function()
	local f = TS.await(TS.Promise.new(function(resolve)
		resolve(TS.import(script, script, "call"))
	end))
	return f.default(2)
end)
local parts = TS.Promise.new(function(resolve)
	resolve(TS.import(script, script, "parts"))
end)
return {
	all = all,
	call = call,
	called = called,
	kept = kept,
	made = made,
	size = size,
	data = data,
	one = one,
	word = word,
	names = names,
	plain = plain,
	space = space,
	five = five,
	merged = merged,
	six = six,
	parts = parts,
}
