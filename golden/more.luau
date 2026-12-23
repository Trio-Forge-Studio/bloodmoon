-- Compiled with roblox-ts v3.0.0
-- Third round: shapes the other fixtures leave out.
local function insert(tree, value)
	if not tree then
		return {
			value = value,
		}
	end
	if value < tree.value then
		tree.left = insert(tree.left, value)
	else
		tree.right = insert(tree.right, value)
	end
	return tree
end
local function walk(tree, visit)
	if tree == nil then
		return nil
	end
	walk(tree.left, visit)
	visit(tree.value)
	walk(tree.right, visit)
end
local root
for _, v in { 5, 2, 8, 1 } do
	root = insert(root, v)
end
walk(root, function(n)
	return print(n)
end)
local function apply(op, a, b)
	repeat
		if op == "add" then
			return a + b
		end
		if op == "sub" then
			return a - b
		end
		if op == "mul" then
			return a * b
		end
	until true
end
local ops = { "add", "sub", "mul" }
for _, op in ops do
	print(op, apply(op, 6, 3))
end
local dog = {
	name = "Rex",
	sound = function(self)
		return "woof"
	end,
}
local _exp = dog.name
local _exp_1 = dog:sound()
local _condition = dog.age
if _condition == nil then
	_condition = "unknown"
end
print(`{_exp} says {_exp_1} at {_condition}`)
if dog.age == nil then
	dog.age = 3
end
dog.age = dog.age + 1
dog.name = "Max"
local memo = {}
local function fib(n)
	local seen = memo[n]
	if seen ~= nil then
		return seen
	end
	local value = if n < 2 then n else fib(n - 1) + fib(n - 2)
	memo[n] = value
	return value
end
print(fib(30))
local grid = {}
for y = 0, 2 do
	local row = {}
	for x = 0, 2 do
		local _arg0 = x * y
		table.insert(row, _arg0)
	end
	table.insert(grid, row)
end
local _exp_2 = grid[2][3]
-- ▼ ReadonlyArray.map ▼
local _newValue = table.create(#grid)
local _callback = function(r)
	return table.concat(r, "")
end
for _k, _v in grid do
	_newValue[_k] = _callback(_v, _k - 1, grid)
end
-- ▲ ReadonlyArray.map ▲
local _exp_3 = table.concat(_newValue, "\n")
local _exp_4 = grid[#grid]
local _original = _exp_4[1]
_exp_4[1] += 1
print(_exp_2, _exp_3, _original)
local outer
outer()
function outer()
	local inner = function()
		local deep = function()
			return #grid
		end
		return deep()
	end
	return inner()
end
local _binding = dog
local who = _binding.name
local age = _binding.age
if age == nil then
	age = 0
end
who ..= "!"
age += 1
local _binding_1, _binding_2 = { 1, 2 }, {
	three = 3,
}
local one = _binding_1[1]
local two = _binding_1[2]
local three = _binding_2.three
print(who, age, one, two, three)
local compose = function(f, g)
	return function(a)
		return g(f(a))
	end
end
print(compose(function(n)
	return n + 1
end, function(n)
	return `{n}`
end)(1))
local total = 0
local guard = 100
while total < 50 do
	local _original_1 = guard
	guard -= 1
	if _original_1 <= 0 then
		break
	end
	if total % 7 == 3 then
		total += 5
		continue
	end
	total += 1
end
local neg = -(-total)
local not2 = not not (total ~= 0 and total == total and total)
local mixed = (total > 3) == not2
local big = 1e6 + 0xff + 1_000 + 0b11 + 0.5
local esc = "a\nb\\c\u0041"
local multi = `line1\
line2 \{braces\} \`tick\``
local _root = root
print(neg, not2, mixed, big, esc, multi, typeof(_root) == "table")
local enumLike = {
	A = 1,
	B = 2,
}
return {
	enumLike = enumLike,
}
