-- Compiled with roblox-ts v3.0.0-dev-d850993
local TOKEN_1 = "from the session"
do
	-- Stays.
	print("production")
	-- At the end.
end
-- Before the next.
print(1)
do
	print("flag")
end
if math.random() > 0.5 then
	print("some")
	-- In between.
elseif math.random() > 0.2 then
	print("others")
end
do
	local a = 1
	print(a)
end
print(2)
if true then
	print(3)
end
if not false then
	print(4)
end
local TOKEN_2 = "from the session"
if TOKEN_2 ~= "" and TOKEN_2 then
	print("a string is no boolean")
end
local PORT_1 = 8080
local SPACED_1 = "some words"
if PORT_1 ~= 0 then
	print("a number")
elseif SPACED_1 ~= "" and SPACED_1 then
	print(5)
end
local function main(x)
	print("first")
	print("called")
	-- Kept, as it is the next one's.
	print(x)
	for i = 1, 2 do
		print(i)
	end
	if x > 1 then
		print("b")
	else
		print("c")
	end
	repeat
		do
			x -= 1
		end
	until not (x > 0)
	while x > 1 do
	end
	do
		print(1)
	end
	repeat
		if x == 1 then
			print(1)
			break
		end
	until true
	local f = function()
		do
			return 1
		end
	end
	return f()
end
main(1)
print("last")
