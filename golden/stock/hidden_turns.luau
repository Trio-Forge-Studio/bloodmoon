-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- The body has a variable with the name of the loop's own, where the turn ends.
local function clause()
	do
		local _i = 0
		local _shouldIncrement = false
		while true do
			local i = _i
			if _shouldIncrement then
				i += 1
			else
				_shouldIncrement = true
			end
			if not (i < 4) then
				break
			end
			local _exp = i
			repeat
				if _exp == 0 then
					local i = "text"
					print(i)
					continue
				end
			until true
			if i == 2 then
				i += 1
			end
			print(i)
			_i = i
		end
	end
end
local function number()
	do
		local _i = 0
		local _shouldIncrement = false
		while true do
			local i = _i
			if _shouldIncrement then
				i += 1
			else
				_shouldIncrement = true
			end
			if not (i < 3) then
				break
			end
			local _exp = i
			repeat
				if _exp == 0 then
					local i = 1
					print(i)
					continue
				end
			until true
			local _original = i
			i += 1
			print(_original)
			_i = i
		end
	end
end
-- In a block of the `case`, and the loop has two.
local function second()
	local total = 0
	do
		local turn = 0
		local _bonus = 1
		local _shouldIncrement = false
		while true do
			local bonus = _bonus
			if _shouldIncrement then
				turn += 1
			else
				_shouldIncrement = true
			end
			if not (turn < 3) then
				break
			end
			repeat
				if turn == 1 then
					local bonus = 10
					total += bonus
					continue
				end
			until true
			if turn ~= 1 then
				local _original = bonus
				bonus += 1
				total += _original
			end
			_bonus = bonus
		end
	end
	return total
end
local function branch()
	do
		local _i = 0
		local _shouldIncrement = false
		while true do
			local i = _i
			if _shouldIncrement then
				i += 1
			else
				_shouldIncrement = true
			end
			if not (i < 6) then
				break
			end
			if i == 2 then
				local i = "one"
				print(i)
				_i = i
				continue
			end
			i += 1
			print(i)
			_i = i
		end
	end
end
local function whole()
	do
		local _i = 0
		local _shouldIncrement = false
		while true do
			local i = _i
			if _shouldIncrement then
				i += 1
			else
				_shouldIncrement = true
			end
			if not (i < 3) then
				break
			end
			local change = function()
				i += 1
				return i
			end
			if i == 0 then
				change()
			end
			do
				local i = "inner"
				print(i)
			end
			print(i)
			_i = i
		end
	end
	do
		local at = 0
		local _last = 5
		local _shouldIncrement = false
		while true do
			local last = _last
			if _shouldIncrement then
				at += 1
			else
				_shouldIncrement = true
			end
			if not (at < last) then
				break
			end
			last -= 1
			if at == 1 then
				local last, at = "last", "at"
				print(at, last)
				_last = last
				continue
			end
			print(at, last)
			_last = last
		end
	end
end
local function kept()
	local all = {}
	for i = 0, 2 do
		table.insert(all, function()
			return i
		end)
		if i > 0 then
			local i = #list
			print(i)
			continue
		end
	end
	local _arg0 = function(f)
		return f()
	end
	-- ▼ ReadonlyArray.map ▼
	local _newValue = table.create(#all)
	for _k, _v in all do
		_newValue[_k] = _arg0(_v, _k - 1, all)
	end
	-- ▲ ReadonlyArray.map ▲
	return _newValue
end
local function caught()
	do
		local _e = 0
		local _shouldIncrement = false
		while true do
			local e = _e
			if _shouldIncrement then
				e += 1
			else
				_shouldIncrement = true
			end
			if not (e < 4) then
				break
			end
			e += 1
			local _exitType, _returns = TS.try(function()
				if e > 1 then
					error({ "text" })
				end
			end, function(e)
				print(e[1])
				return TS.TRY_CONTINUE
			end)
			if _exitType then
				_e = e
				continue
			end
			_e = e
		end
	end
end
-- The name `i_1` is taken.
local function taken(i_1)
	do
		local _i = 0
		local _shouldIncrement = false
		while true do
			local i = _i
			if _shouldIncrement then
				i += 1
			else
				_shouldIncrement = true
			end
			if not (i < 4) then
				break
			end
			i += i_1
			if i > 1 then
				local i = "text"
				print(i)
				_i = i
				continue
			end
			print(i)
			_i = i
		end
	end
end
-- Nothing hides it where a turn ends.
local function plain()
	do
		local _i = 0
		local _shouldIncrement = false
		while true do
			local i = _i
			if _shouldIncrement then
				i += 1
			else
				_shouldIncrement = true
			end
			if not (i < 4) then
				break
			end
			if i == 1 then
				local i = "text"
				print(i)
			end
			i += 1
			if i > 2 then
				_i = i
				continue
			end
			print(i)
			_i = i
		end
	end
end
-- A name counts as it is meant, not as it is written.
local function escaped()
	local n_1 = 9
	do
		local _n = 0
		while true do
			local n = _n
			local _original = n
			n += 1
			if not (_original < 1) then
				break
			end
			local n = 1
			print(n, n_1)
			_n = n
		end
	end
	do
		local _i = 0
		while true do
			local i = _i
			if not (i < 2) then
				break
			end
			i += 1
			print(i)
			if i == 1 then
				local i = 9
				_i = i
				continue
			end
			_i = i
		end
	end
	do
		local _i = 0
		while true do
			local i = _i
			if not (i < 2) then
				break
			end
			i += 1
			print(i)
			local _exitType, _returns = TS.try(function()
				if i == 1 then
					error("text")
				end
			end, function(i)
				return TS.TRY_CONTINUE
			end)
			if _exitType then
				_i = i
				continue
			end
			_i = i
		end
	end
end
return {
	clause = clause,
	number = number,
	second = second,
	branch = branch,
	whole = whole,
	kept = kept,
	caught = caught,
	taken = taken,
	plain = plain,
	escaped = escaped,
}
