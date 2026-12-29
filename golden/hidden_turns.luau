-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- The body has a variable with the name of the loop's own, where the turn ends.
local function clause()
	do
		local _i = 0
		local _shouldIncrement = false
		while true do
			local i_2 = _i
			if _shouldIncrement then
				i_2 += 1
			else
				_shouldIncrement = true
			end
			if not (i_2 < 4) then
				break
			end
			local _exp = i_2
			if _exp == 0 then
				local i = "text"
				print(i)
				_i = i_2
				continue
			end
			if i_2 == 2 then
				i_2 += 1
			end
			print(i_2)
			_i = i_2
		end
	end
end
local function number()
	do
		local _i = 0
		local _shouldIncrement = false
		while true do
			local i_3 = _i
			if _shouldIncrement then
				i_3 += 1
			else
				_shouldIncrement = true
			end
			if not (i_3 < 3) then
				break
			end
			local _exp = i_3
			if _exp == 0 then
				local i = 1
				print(i)
				_i = i_3
				continue
			end
			local _original = i_3
			i_3 += 1
			print(_original)
			_i = i_3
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
			local bonus_1 = _bonus
			if _shouldIncrement then
				turn += 1
			else
				_shouldIncrement = true
			end
			if not (turn < 3) then
				break
			end
			if turn == 1 then
				local bonus = 10
				total += bonus
				_bonus = bonus_1
				continue
			end
			if turn ~= 1 then
				local _original = bonus_1
				bonus_1 += 1
				total += _original
			end
			_bonus = bonus_1
		end
	end
	return total
end
local function branch()
	do
		local _i = 0
		local _shouldIncrement = false
		while true do
			local i_4 = _i
			if _shouldIncrement then
				i_4 += 1
			else
				_shouldIncrement = true
			end
			if not (i_4 < 6) then
				break
			end
			if i_4 == 2 then
				local i = "one"
				print(i)
				_i = i_4
				continue
			end
			i_4 += 1
			print(i_4)
			_i = i_4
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
			local last_1 = _last
			if _shouldIncrement then
				at += 1
			else
				_shouldIncrement = true
			end
			if not (at < last_1) then
				break
			end
			last_1 -= 1
			if at == 1 then
				local last, at = "last", "at"
				print(at, last)
				_last = last_1
				continue
			end
			print(at, last_1)
			_last = last_1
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
			local e_1 = _e
			if _shouldIncrement then
				e_1 += 1
			else
				_shouldIncrement = true
			end
			if not (e_1 < 4) then
				break
			end
			e_1 += 1
			local _exitType, _returns = TS.try(function()
				if e_1 > 1 then
					error({ "text" })
				end
			end, function(e)
				print(e[1])
				return TS.TRY_CONTINUE
			end)
			if _exitType then
				_e = e_1
				continue
			end
			_e = e_1
		end
	end
end
-- The name `i_1` is taken.
local function taken(i_1)
	do
		local _i = 0
		local _shouldIncrement = false
		while true do
			local i_5 = _i
			if _shouldIncrement then
				i_5 += 1
			else
				_shouldIncrement = true
			end
			if not (i_5 < 4) then
				break
			end
			i_5 += i_1
			if i_5 > 1 then
				local i = "text"
				print(i)
				_i = i_5
				continue
			end
			print(i_5)
			_i = i_5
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
			local n_2 = _n
			local _original = n_2
			n_2 += 1
			if not (_original < 1) then
				break
			end
			local n = 1
			print(n, n_1)
			_n = n_2
		end
	end
	do
		local _i = 0
		while true do
			local i_6 = _i
			if not (i_6 < 2) then
				break
			end
			i_6 += 1
			print(i_6)
			if i_6 == 1 then
				local i = 9
				_i = i_6
				continue
			end
			_i = i_6
		end
	end
	do
		local _i = 0
		while true do
			local i_7 = _i
			if not (i_7 < 2) then
				break
			end
			i_7 += 1
			print(i_7)
			local _exitType, _returns = TS.try(function()
				if i_7 == 1 then
					error("text")
				end
			end, function(i)
				return TS.TRY_CONTINUE
			end)
			if _exitType then
				_i = i_7
				continue
			end
			_i = i_7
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
