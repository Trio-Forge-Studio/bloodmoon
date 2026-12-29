-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- Comments and odd places
-- before
TS.try(function()
	print("in")
	-- last of the block
end, function(e)
	-- only a comment
end, function()
	-- first
	print("fin")
end)
local hits = 0
local bump = function()
	hits += 1
	return hits
end
for _, n in { 0, 1 } do
	if n == 0 then
		TS.try(function()
			bump()
		end, function() end)
	else
		TS.try(function()
			bump()
		end, nil, function()
			bump()
		end)
	end
end
for _, x in { 1, 2 } do
	local _exitType, _returns = TS.try(function()
		if x == 1 then
			return TS.TRY_CONTINUE
		end
		bump()
	end, function() end)
	if _exitType then
		continue
	end
end
while hits < 9 do
	local _exitType, _returns = TS.try(function()
		bump()
		if hits == 6 then
			return TS.TRY_BREAK
		end
	end, nil, function() end)
	if _exitType then
		break
	end
end
-- Declared in one place, used in another
local function hoisted(n)
	local value, helper
	local later = function()
		local _exitType, _returns = TS.try(function()
			return TS.TRY_RETURN, table.pack(value + helper())
		end, function()
			return TS.TRY_RETURN, table.pack(-1)
		end)
		if _exitType then
			return unpack(_returns, 1, _returns.n)
		end
	end
	value = n
	local deep
	function helper()
		local _exitType, _returns = TS.try(function()
			return TS.TRY_RETURN, table.pack(deep)
		end, nil, function()
			bump()
		end)
		if _exitType then
			return unpack(_returns, 1, _returns.n)
		end
	end
	deep = 10
	return later()
end
local function cases(n)
	repeat
		local _fallthrough = false
		local shared
		if n == 1 then
			shared = "one"
			TS.try(function()
				shared ..= "!"
			end, function() end)
			print(shared)
			_fallthrough = true
		end
		if _fallthrough or n == 2 then
			local _exitType, _returns = TS.try(function()
				shared = "two"
				print(shared)
				return TS.TRY_BREAK
			end, function()
				return TS.TRY_BREAK
			end)
			if _exitType then
				break
			end
			_fallthrough = true
		end
		if _fallthrough or n == 3 then
			local _exitType, _returns = TS.try(function()
				return TS.TRY_RETURN, table.pack("three")
			end, nil, function()
				print("leaving")
			end)
			if _exitType then
				return unpack(_returns, 1, _returns.n)
			end
		end
		local _exitType, _returns = TS.try(function()
			return TS.TRY_BREAK
		end, nil, function()
			print("default")
		end)
		if _exitType then
			break
		end
	until true
	return "end"
end
-- Methods, and `this`
local counter = {
	n = 0,
	add = function(self, by)
		local _exitType, _returns = TS.try(function()
			if by < 0 then
				error("negative")
			end
			self.n += by
			return TS.TRY_RETURN, table.pack(self.n)
		end, function(e)
			print(e)
			return TS.TRY_RETURN, table.pack(self.n)
		end)
		if _exitType then
			return unpack(_returns, 1, _returns.n)
		end
	end,
	read = function(self)
		local _exitType, _returns = TS.try(function()
			local inner = function()
				return self.n
			end
			return TS.TRY_RETURN, table.pack(inner())
		end, nil, function()
			self.n = 0
		end)
		if _exitType then
			return unpack(_returns, 1, _returns.n)
		end
	end,
}
print(counter:add(2), counter:add(-1), counter:add(3), counter:read(), counter.n)
-- Statements a value needs first, in each way out
local function needs(o, xs)
	local i = 0
	while true do
		local _exitType, _returns = TS.try(function()
			local _original = i
			i += 1
			if xs[_original + 1] == nil then
				local _result = o.a
				if _result ~= nil then
					_result = _result.b
				end
				local _condition = _result
				if _condition == nil then
					_condition = i
				end
				return TS.TRY_RETURN, table.pack(_condition)
			end
			if i > 2 then
				local _original_1 = i
				i += 1
				error(`{_original_1}{i}`)
			end
			local _index = i + 1
			if xs[_index] == nil then
				xs[_index] = 7
			end
			return TS.TRY_CONTINUE
		end, function(e)
			local _result
			if e == "34" then
				i += 2
				_result = i
			else
				_result = i
			end
			return TS.TRY_RETURN, table.pack(_result)
		end)
		if _exitType == TS.TRY_RETURN then
			return unpack(_returns, 1, _returns.n)
		elseif _exitType then
			continue
		end
	end
end
-- The value of an expression, dropped or kept
local function voids(f)
	local _exitType, _returns = TS.try(function()
		return TS.TRY_RETURN, table.pack(f())
	end, function()
		local _ = 0
		return TS.TRY_RETURN, table.pack(nil)
	end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
end
local function nothingLeft(b)
	local _exitType, _returns = TS.try(function()
		if b then
			return TS.TRY_RETURN, table.pack(nil)
		end
	end, function(e)
		error(e)
	end, function()
		if not b then
			return TS.TRY_RETURN, table.pack(nil)
		end
	end)
	if _exitType then
		return unpack(_returns, 1, _returns.n)
	end
end
-- Three deep, leaving by all of them
local function deep(way)
	local seen = {}
	for i = 0, 2 do
		local _exitType, _returns = TS.try(function()
			local _exitType_1, _returns_1 = TS.try(function()
				local _exitType_2, _returns_2 = TS.try(function()
					table.insert(seen, i)
					if way == 1 then
						return TS.TRY_RETURN, table.pack(#seen)
					end
					if way == 2 then
						return TS.TRY_BREAK
					end
					if way == 3 and i < 2 then
						return TS.TRY_CONTINUE
					end
					if way == 4 then
						error("lost")
					end
				end, nil, function()
					table.insert(seen, 10)
				end)
				if _exitType_2 then
					return _exitType_2, _returns_2
				end
				table.insert(seen, 20)
			end, function(e)
				table.insert(seen, 30)
				if way == 4 then
					error(e)
				end
			end, function()
				table.insert(seen, 40)
			end)
			if _exitType_1 then
				return _exitType_1, _returns_1
			end
			table.insert(seen, 50)
		end, function()
			table.insert(seen, 60)
		end)
		if _exitType == TS.TRY_RETURN then
			return unpack(_returns, 1, _returns.n)
		elseif _exitType == TS.TRY_BREAK then
			break
		elseif _exitType then
			continue
		end
	end
	return table.concat(seen, " ")
end
local function finallyWins(way)
	for _, x in { 1, 2, 3 } do
		local _exitType, _returns = TS.try(function()
			if way == 1 then
				return TS.TRY_RETURN, table.pack("try")
			end
			error("bad")
		end, function()
			if way == 2 then
				return TS.TRY_RETURN, table.pack("catch")
			end
			error("again")
		end, function()
			if x < 3 then
				return TS.TRY_CONTINUE
			end
			if way == 3 then
				return TS.TRY_BREAK
			end
		end)
		if _exitType == TS.TRY_RETURN then
			return unpack(_returns, 1, _returns.n)
		elseif _exitType == TS.TRY_BREAK then
			break
		elseif _exitType then
			continue
		end
	end
	return "after"
end
return {
	hoisted = hoisted,
	cases = cases,
	needs = needs,
	voids = voids,
	nothingLeft = nothingLeft,
	deep = deep,
	finallyWins = finallyWins,
	counter = counter,
}
