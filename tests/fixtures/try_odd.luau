-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Comments and odd places
-- before
local _success, _error = pcall(function()
	print("in")
	-- last of the block
end)
if not _success then
	_success, _error = pcall(function()
		-- only a comment
	end)
end
-- first
print("fin")
if not _success then
	error(_error, 0)
end
local hits = 0
local bump = function()
	hits += 1
	return hits
end
for _, n in { 0, 1 } do
	if n == 0 then
		pcall(function()
			bump()
		end)
	else
		local _success_1, _error_1 = pcall(function()
			bump()
		end)
		bump()
		if not _success_1 then
			error(_error_1, 0)
		end
	end
end
for _, x in { 1, 2 } do
	local _success_1, _left = pcall(function()
		if x == 1 then
			return true
		end
		bump()
	end)
	if _success_1 and _left then
		continue
	end
end
while hits < 9 do
	local _success_1, _left = pcall(function()
		bump()
		if hits == 6 then
			return true
		end
	end)
	if not _success_1 then
		error(_left, 0)
	elseif _left then
		break
	end
end
-- Declared in one place, used in another
local function hoisted(n)
	local value, helper
	local later = function()
		local _success_1, _left, _value = pcall(function()
			return true, value + helper()
		end)
		if not _success_1 then
			return -1
		elseif _left then
			return _value
		end
	end
	value = n
	local deep
	function helper()
		local _success_1, _left, _value = pcall(function()
			return true, deep
		end)
		bump()
		if not _success_1 then
			error(_left, 0)
		elseif _left then
			return _value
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
			pcall(function()
				shared ..= "!"
			end)
			print(shared)
			_fallthrough = true
		end
		if _fallthrough or n == 2 then
			local _success_1, _left = pcall(function()
				shared = "two"
				print(shared)
				return true
			end)
			if not _success_1 then
				break
			elseif _left then
				break
			end
			_fallthrough = true
		end
		if _fallthrough or n == 3 then
			local _success_1, _left, _value = pcall(function()
				return true, "three"
			end)
			print("leaving")
			if not _success_1 then
				error(_left, 0)
			elseif _left then
				return _value
			end
		end
		local _success_1, _left = pcall(function()
			return true
		end)
		print("default")
		if not _success_1 then
			error(_left, 0)
		elseif _left then
			break
		end
	until true
	return "end"
end
-- Methods, and `this`
local counter = {
	n = 0,
	add = function(self, by)
		local _success_1, _left, _value = pcall(function()
			if by < 0 then
				error("negative")
			end
			self.n += by
			return true, self.n
		end)
		if not _success_1 then
			local e = _left
			print(e)
			return self.n
		elseif _left then
			return _value
		end
	end,
	read = function(self)
		local _success_1, _left, _value = pcall(function()
			local inner = function()
				return self.n
			end
			return true, inner()
		end)
		self.n = 0
		if not _success_1 then
			error(_left, 0)
		elseif _left then
			return _value
		end
	end,
}
print(counter:add(2), counter:add(-1), counter:add(3), counter:read(), counter.n)
-- Statements a value needs first, in each way out
local function needs(o, xs)
	local i = 0
	while true do
		local _success_1, _left, _value = pcall(function()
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
				return "return", _condition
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
			return "continue"
		end)
		if not _success_1 then
			local e = _left
			local _result
			if e == "34" then
				i += 2
				_result = i
			else
				_result = i
			end
			return _result
		elseif _left == "return" then
			return _value
		elseif _left then
			continue
		end
	end
end
-- The value of an expression, dropped or kept
local function voids(f)
	local _success_1, _left, _value = pcall(function()
		return true, f()
	end)
	if not _success_1 then
		local _ = 0
		return nil
	elseif _left then
		return _value
	end
end
local function nothingLeft(b)
	local _success_1, _left = pcall(function()
		if b then
			return true
		end
	end)
	if not _success_1 then
		_success_1, _left = pcall(function(e)
			error(e)
		end, _left)
	end
	if not b then
		return nil
	end
	if not _success_1 then
		error(_left, 0)
	elseif _left then
		return nil
	end
end
-- Three deep, leaving by all of them
local function deep(way)
	local seen = {}
	for i = 0, 2 do
		local _success_1, _left, _value = pcall(function()
			local _success_2, _left_1, _value_1 = pcall(function()
				local _success_3, _left_2, _value_2 = pcall(function()
					table.insert(seen, i)
					if way == 1 then
						return "return", #seen
					end
					if way == 2 then
						return "break"
					end
					if way == 3 and i < 2 then
						return "continue"
					end
					if way == 4 then
						error("lost")
					end
				end)
				table.insert(seen, 10)
				if not _success_3 then
					error(_left_2, 0)
				elseif _left_2 == "return" then
					return "return", _value_2
				elseif _left_2 == "break" then
					return "break"
				elseif _left_2 then
					return "continue"
				end
				table.insert(seen, 20)
			end)
			if not _success_2 then
				_success_2, _left_1, _value_1 = pcall(function(e)
					table.insert(seen, 30)
					if way == 4 then
						error(e)
					end
				end, _left_1)
			end
			table.insert(seen, 40)
			if not _success_2 then
				error(_left_1, 0)
			elseif _left_1 == "return" then
				return "return", _value_1
			elseif _left_1 == "break" then
				return "break"
			elseif _left_1 then
				return "continue"
			end
			table.insert(seen, 50)
		end)
		if not _success_1 then
			table.insert(seen, 60)
		elseif _left == "return" then
			return _value
		elseif _left == "break" then
			break
		elseif _left then
			continue
		end
	end
	return table.concat(seen, " ")
end
local function finallyWins(way)
	for _, x in { 1, 2, 3 } do
		local _success_1, _left, _value = pcall(function()
			if way == 1 then
				return true, "try"
			end
			error("bad")
		end)
		if not _success_1 then
			_success_1, _left, _value = pcall(function()
				if way == 2 then
					return true, "catch"
				end
				error("again")
			end)
		end
		if x < 3 then
			continue
		end
		if way == 3 then
			break
		end
		if not _success_1 then
			error(_left, 0)
		elseif _left then
			return _value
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
