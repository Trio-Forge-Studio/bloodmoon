local show = require("../show").make(require("./stand_in"))

local function is(received: string, expected: string)
	if received ~= expected then
		error(`expected:\n{expected}\nreceived:\n{received}`, 2)
	end
end

-- As roblox-ts writes a class.
local Foo = setmetatable({}, {
	__tostring = function()
		return "Foo"
	end,
})
Foo.__index = Foo
local function foo(fields)
	return setmetatable(fields, Foo)
end

local function numbers(count: number)
	local result = {}
	for number = 1, count do
		result[number] = number
	end
	return result
end

local tests = {}

function tests.simple_values()
	is(show.line(nil), "nil")
	is(show.line(true), "true")
	is(show.line(1.5), "1.5")
	is(show.line(-0), "-0")
	is(show.line(0 / 0), "nan")
	is(show.line(-(0 / 0)), "nan")
	is(show.line(math.huge), "inf")
	is(show.line(coroutine.create(print)), "[Thread]")
	is(show.line(buffer.create(3)), "[Buffer of 3 bytes]")
end

function tests.strings()
	is(show.line("a"), '"a"')
	is(show.line('say "a" \\ b'), '"say \\"a\\" \\\\ b"')
	is(show.line("é"), '"é"')
	is(show.line("a\0b\r"), '"a\\0b\\13"')
	is(show.line("a\255"), '"a\\255"')
	is(show.line(string.rep("a", 1200)), `"{string.rep("a", 1000)}"… 1200 characters`)
	-- The cut is not in the middle of é.
	is(show.line("a" .. string.rep("é", 600)), `"a{string.rep("é", 499)}"… 1201 characters`)
end

function tests.tables()
	is(show.line({}), "{}")
	is(show.line({ 1, "a", { true } }), '[1, "a", [true]]')
	is(show.line({ 1, nil, 3 }), "[1, nil, 3]")
	is(show.line({ b = 1, a = { c = 2 }, [10] = 1, [9] = 1 }), '{9: 1, 10: 1, "a": {"c": 2}, "b": 1}')
	is(show.line({ [{ x = 2 }] = 1, [{ x = 1 }] = 2 }), '{{"x": 1}: 2, {"x": 2}: 1}')
	is(show.line({ [5] = true }), "{5: true}")
	is(show.lines({ a = { 1 }, b = {} }), '{\n  "a": [\n    1,\n  ],\n  "b": {},\n}')
end

function tests.functions()
	local function named() end
	is(show.line(named), "[Function named]")
	is(show.line(function() end), "[Function anonymous]")
end

function tests.classes()
	is(show.line(foo({ a = 1 })), 'Foo {"a": 1}')
	is(show.line(foo({})), "Foo {}")
	is(show.line(Foo), "[class Foo]")
	local promise = setmetatable({ _status = "Resolved" }, {
		__tostring = function(self)
			return `Promise({self._status})`
		end,
	})
	is(show.line(promise), "Promise(Resolved)")
	is(show.line(setmetatable({ a = 1 }, {})), '{"a": 1}')
	is(
		show.line(setmetatable({}, {
			__tostring = function()
				error("no")
			end,
		})),
		"[table]"
	)
end

function tests.roblox()
	local stand_in = require("./stand_in")
	is(show.line(stand_in.vector(1, 2)), "Vector2(1, 2)")
	is(show.line({ stand_in.instance("Part", { Name = "Door" }) }), '["Door" [Part]]')
end

function tests.cycles()
	local a = { name = "a" }
	a.self = a
	is(show.line(a), '{"name": "a", "self": [Circular]}')
	local shared = { 1 }
	is(show.line({ shared, shared }), "[[1], [1]]")
end

function tests.large()
	is(show.line(numbers(101)), string.gsub(show.line(numbers(100)), "%]", ", … 1 more]"))
	local deep = {}
	local inner = deep
	for _ = 1, 12 do
		inner.a = {}
		inner = inner.a
	end
	is(show.line(deep), string.rep('{"a": ', 10) .. "[Table]" .. string.rep("}", 10))
	-- Every level twice: written out it would be 2^40 values.
	local wide = {}
	for _ = 1, 40 do
		wide = { wide, wide }
	end
	assert(#show.line(wide) < 10000)
	assert(#show.lines(wide) < 5000000)
end

function tests.difference_of_small_values()
	is(show.difference(4, 5), "Expected: 4\nReceived: 5")
	is(show.difference(4, "4"), 'Expected: 4\nReceived: "4"')
	is(show.difference({ 1 }, 1, "Expected value", "Received value"), "Expected value: [1]\nReceived value: 1")
	is(show.difference("a", "b"), 'Expected: "a"\nReceived: "b"')
	is(show.difference({ a = 1 }, { a = 1 }), 'Expected: {"a": 1}\nReceived: serializes to the same string')
end

function tests.difference_of_tables()
	is(
		show.difference({ a = 1, b = { 1, 2 } }, { a = 1, b = { 1, 3, 4 } }),
		[[
- Expected  - 1
+ Received  + 2

  {
    "a": 1,
    "b": [
      1,
-     2,
+     3,
+     4,
    ],
  }]]
	)
end

function tests.difference_without_regard_to_indent()
	is(
		show.difference({ a = 1 }, { x = { a = 1 } }),
		[[
- Expected  - 0
+ Received  + 2

  {
+   "x": {
      "a": 1,
+   },
  }]]
	)
end

function tests.difference_shows_what_is_around()
	local expected, received = numbers(40), numbers(40)
	received[10] = 0
	received[30] = 0
	is(
		show.difference(expected, received),
		[[
- Expected  - 2
+ Received  + 2

@@ -6,11 +6,11 @@
    5,
    6,
    7,
    8,
    9,
-   10,
+   0,
    11,
    12,
    13,
    14,
    15,
@@ -26,11 +26,11 @@
    25,
    26,
    27,
    28,
    29,
-   30,
+   0,
    31,
    32,
    33,
    34,
    35,]]
	)
end

function tests.difference_of_texts()
	is(show.difference("a\nb\nc", "a\nx\nc\n"), "- Expected  - 1\n+ Received  + 2\n\n  a\n- b\n+ x\n  c\n+")
	local long = string.rep("a", 3000)
	is(
		show.difference(long .. "x", long .. "yz"),
		`Expected: …"{string.rep("a", 100)}x"\nReceived: …"{string.rep("a", 100)}yz"`
	)
end

function tests.difference_leaves_out_what_a_matcher_accepts()
	local anything = {
		asymmetricMatch = function()
			return true
		end,
		toAsymmetricMatcher = function()
			return "Anything"
		end,
	}
	is(
		show.difference({ a = anything, b = 1 }, { a = 5, b = 2 }),
		'- Expected  - 1\n+ Received  + 1\n\n  {\n    "a": Anything,\n-   "b": 1,\n+   "b": 2,\n  }'
	)
end

function tests.difference_of_large_values_ends()
	local expected, received = {}, {}
	for number = 1, 6000 do
		expected[number] = number
		received[number] = -number
	end
	local text = show.difference(expected, received)
	assert(string.find(text, "%- Expected  %- 6000\n%+ Received  %+ 6000"), text)
	assert(string.find(text, "… 11802 more lines$"), string.sub(text, -100))
end

function tests.difference_beyond_what_is_compared()
	local expected, received = {}, {}
	for number = 1, 30000 do
		expected[number] = { x = number }
		received[number] = { x = number }
	end
	received[29000].x = 0
	is(
		show.difference(expected, received),
		'Both are long, and first differ at [29000]["x"]\n\nExpected: 29000\nReceived: 0'
	)
end

-- Against a slow and simple count of the lines two lists share.
function tests.difference_is_the_shortest()
	local random = 7
	local function next_random(limit: number): number
		random = (random * 1103515245 + 12345) % 2147483648
		return random // 65536 % limit + 1
	end
	for _ = 1, 200 do
		local a, b = {}, {}
		for place = 1, next_random(12) do
			a[place] = next_random(4)
		end
		for place = 1, next_random(12) do
			b[place] = next_random(4)
		end
		local common = {}
		for i = 0, #a do
			common[i] = { [0] = 0 }
			for j = 1, #b do
				common[i][j] = if i == 0
					then 0
					elseif a[i] == b[j] then common[i - 1][j - 1] + 1
					else math.max(common[i - 1][j], common[i][j - 1])
			end
		end
		local shared = common[#a][#b]
		local lines, removed, added = show.changes(a, b)
		if #a == #b and shared == #a then
			assert(lines == nil)
		else
			assert(removed == #a - shared and added == #b - shared, table.concat(lines, "\n"))
		end
	end
end

return tests
