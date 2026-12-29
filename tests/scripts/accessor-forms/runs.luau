local C = {}
C.__index = function(self, k)
	if k == "gen" then
		local co = coroutine.wrap(function() coroutine.yield(1) coroutine.yield(2) end)
		return co() + co()
	elseif k == "try" then
		local ok, err = pcall(function() error({ message = "boom" }) end)
		return err.message
	elseif k == "throws" then
		error({ message = "thrown" })
	elseif k == "und" then
		return
	elseif k == "iter" then
		local n = 0
		for k, v in { 1, 2, 3 } do n += v end
		return n
	end
	return nil
end
local o = setmetatable({}, C)
local co = coroutine.create(function()
	print(o.gen, o.try, o.und, o.iter)
	local ok, e = pcall(function() return o.throws end)
	print(ok, e.message)
end)
print(coroutine.resume(co))

-- __iter and pairs
local L = setmetatable({ a = 1 }, { __index = function(_, k) if k == "x" then return 5 end return nil end, __iter = function(t)
	local keys = {}
	for k, v in next, t do keys[#keys+1] = { k, v } end
	keys[#keys+1] = { "x", t.x }
	local i = 0
	return function() i += 1 local e = keys[i] if e then return e[1], e[2] end return nil end
end })
for k, v in L do print("in", k, v) end
for k, v in pairs(L) do print("pairs", k, v) end
local ok, e = pcall(table.clone, L) print(ok, e)
