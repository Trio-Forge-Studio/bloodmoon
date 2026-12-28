-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- `continue` in a `switch` goes on with the loop around it. In Luau it only leaves the `switch`, and
-- what stands after the `switch` runs. One line for each shape.
local said = {}
local tell = function(shape)
	print(`{shape}: {table.concat(said, " ")}`)
	said = {}
end
for _, n in { 0, 1 } do
	repeat
		if n == 0 then
			continue
		end
		if n == 1 then
			table.insert(said, "one")
		end
	until true
	table.insert(said, `after {n}`)
end
tell("for of")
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
		repeat
			if i == 1 then
				i += 1
				continue
			end
		until true
		table.insert(said, `after {i}`)
		_i = i
	end
end
tell("for")
local left = 3
while left > 0 do
	left -= 1
	repeat
		if left == 1 then
			continue
		end
	until true
	table.insert(said, `after {left}`)
end
tell("while")
repeat
	do
		left += 1
		repeat
			if left == 1 then
				continue
			end
			table.insert(said, "other")
		until true
		table.insert(said, `after {left}`)
	end
until not (left < 3)
tell("do")
for _, n in { 0, 1, 2 } do
	repeat
		if n == 0 then
			table.insert(said, "zero")
		end
		local _exp = n + 1
		repeat
			if _exp == 1 then
				continue
			end
			if _exp == 2 then
				break
			end
			table.insert(said, "inner")
		until true
		table.insert(said, `between {n}`)
	until true
	table.insert(said, `after {n}`)
end
tell("switch in a switch")
for _, n in { 0, 1, 2 } do
	repeat
		local _fallthrough = false
		if n == 0 then
			local _exitType, _returns = TS.try(function()
				return TS.TRY_CONTINUE
			end, nil, function()
				table.insert(said, "finally")
			end)
			if _exitType then
				continue
			end
			_fallthrough = true
		end
		if _fallthrough or n == 1 then
			local _exitType, _returns = TS.try(function()
				if n == 1 then
					error("thrown", 0)
				end
			end, function()
				return TS.TRY_CONTINUE
			end)
			if _exitType then
				continue
			end
		end
	until true
	table.insert(said, `after {n}`)
end
tell("behind try")
for _, n in { 0, 1, 2 } do
	repeat
		if n == 0 then
			for _1, m in { 0, 1 } do
				if m == 0 then
					continue
				end
				table.insert(said, `inner {m}`)
			end
			break
		end
		if n == 1 then
			if left > 0 then
				continue
			end
		end
	until true
	table.insert(said, `after {n}`)
end
tell("in an if, beside a loop of its own")
for _, n in { 0, 1 } do
	for _1, m in { 0, 1 } do
		repeat
			if m == 0 then
				continue
			end
		until true
		table.insert(said, `{n}{m}`)
	end
end
tell("two loops")
-- Where nothing stands after the `switch`, and in an `if`, it is right.
for _, n in { 0, 1, 2 } do
	repeat
		if n == 1 then
			continue
		end
		table.insert(said, `{n}`)
	until true
end
tell("nothing after")
for _, n in { 0, 1, 2 } do
	if n == 1 then
		continue
	end
	table.insert(said, `{n}`)
end
tell("no switch")
return nil
