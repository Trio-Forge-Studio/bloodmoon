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
	if n == 0 then
		continue
	elseif n == 1 then
		table.insert(said, "one")
	end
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
		if i == 1 then
			i += 1
			_i = i
			continue
		end
		table.insert(said, `after {i}`)
		_i = i
	end
end
tell("for")
local left = 3
while left > 0 do
	left -= 1
	if left == 1 then
		continue
	end
	table.insert(said, `after {left}`)
end
tell("while")
repeat
	do
		left += 1
		if left == 1 then
			continue
		else
			table.insert(said, "other")
		end
		table.insert(said, `after {left}`)
	end
until not (left < 3)
tell("do")
for _, n in { 0, 1, 2 } do
	local _continue = false
	repeat
		if n == 0 then
			table.insert(said, "zero")
		end
		local _exp = n + 1
		if _exp == 1 then
			_continue = true
			break
		elseif _exp == 2 then
		else
			table.insert(said, "inner")
		end
		table.insert(said, `between {n}`)
	until true
	if _continue then
		continue
	end
	table.insert(said, `after {n}`)
end
tell("switch in a switch")
for _, n in { 0, 1, 2 } do
	local _continue = false
	repeat
		local _fallthrough = false
		if n == 0 then
			local _success, _left = xpcall(function()
				return true
			end, TS.keep)
			local _thrown = not _success and TS.kept(_left)
			table.insert(said, "finally")
			if not _success then
				error(TS.rethrown(_left, _thrown), 0)
			elseif _left then
				_continue = true
				break
			end
			_fallthrough = true
		end
		if _fallthrough or n == 1 then
			local _success = pcall(function()
				if n == 1 then
					error("thrown", 0)
				end
			end)
			if not _success then
				_continue = true
				break
			end
		end
	until true
	if _continue then
		continue
	end
	table.insert(said, `after {n}`)
end
tell("behind try")
for _, n in { 0, 1, 2 } do
	if n == 0 then
		for _1, m in { 0, 1 } do
			if m == 0 then
				continue
			end
			table.insert(said, `inner {m}`)
		end
	elseif n == 1 then
		if left > 0 then
			continue
		end
	end
	table.insert(said, `after {n}`)
end
tell("in an if, beside a loop of its own")
for _, n in { 0, 1 } do
	for _1, m in { 0, 1 } do
		if m == 0 then
			continue
		end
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
