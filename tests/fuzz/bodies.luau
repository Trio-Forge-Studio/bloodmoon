-- What the functions that a generated program only declares do in Luau: `bodies.js` says how, and is the same in
-- JavaScript. `sides.mjs` puts this into `../scripts/run/lune.luau`, which has `env`, `show` and `say`.
do
	local calls = 0
	local function count(name: string, ...: any): number
		local args, n = {}, select("#", ...)
		while n > 0 and (select(n, ...)) == nil do
			n -= 1
		end
		for i = 1, n do
			args[i] = show((select(i, ...)))
		end
		say(`{name}({table.concat(args, ", ")})`)
		calls += 1
		if calls > 3000 then
			error("too many calls", 0)
		end
		return calls
	end
	local function pick(list: { any }, n: number): any
		return list[n % #list + 1]
	end
	local function number(n: number): number
		return pick({ 1, 2, 0, 3, -1, 2.5, 10 }, n)
	end
	local function text(n: number): string
		return pick({ "a", "", "b", "12", "xyz" }, n)
	end
	local function list(n: number): { number }
		return pick({ { 1, 2, 3 }, { 4, 0 }, { 5 }, {} }, n)
	end

	local function object(n: number, deep: boolean): any
		local o: any = { n = number(n), xs = pick({ { 1, 2, 3 }, { 5 }, { 2, 0 }, {} }, n) }
		-- A property that holds a function gets no `self`, and a method does.
		function o.f(x)
			return number(count("f", x))
		end
		function o:m(x)
			return self.n + number(count("m", x))
		end
		if n % 2 == 0 then
			o.s = text(n)
		end
		if n % 3 == 0 then
			o.b = n % 2 == 0
		end
		if n % 4 == 1 then
			o.z = number(n + 1)
		end
		if n % 5 < 2 then
			o.ss = { "p", "q" }
		end
		if n % 3 == 1 then
			function o.g(x)
				return number(count("g", x))
			end
		end
		if n % 4 == 2 then
			function o:k(x, y)
				local call = count("k", x, y)
				return if call % 3 == 0 then nil else number(call)
			end
		end
		if deep and n % 2 == 1 then
			o.o = object(n + 1, false)
		end
		return o
	end
	local function instance(n: number): any
		local k: any = { n = number(n) }
		function k:m(x)
			return self.n + number(count("m", x))
		end
		if n % 2 == 0 then
			k.s = text(n)
		end
		return k
	end

	local function define(name: string, make: (n: number) -> ...any)
		env[name] = function(...)
			return make(count(name, ...))
		end
	end
	local function maybe(name: string, make: (n: number) -> any)
		define(name, function(n)
			if n % 3 == 0 then
				return nil
			end
			return make(n)
		end)
	end
	local function even(n: number): boolean
		return n % 2 == 0
	end
	local function deep(n: number): any
		return object(n, true)
	end
	define("fn", number)
	define("fs", text)
	define("fb", even)
	define("fo", deep)
	maybe("mn", number)
	maybe("ms", text)
	maybe("mb", even)
	maybe("mo", deep)
	define("fu", function(n)
		return if n % 2 == 0 then number(n) else text(n)
	end)
	define("fa", list)
	maybe("ma", list)
	define("fz", function(n)
		return pick({ { "a", "b" }, {}, { "c" } }, n)
	end)
	define("fos", function(n)
		return pick({ { object(n, false), object(n + 1, false) }, {}, { object(n, true) } }, n)
	end)
	define("fbs", function(n)
		return pick({ { true, false }, {}, { false } }, n)
	end)
	define("fk", instance)
	define("fmap", function(n)
		return pick({ { a = 1, b = 2 }, {}, { a = 0 } }, n)
	end)
	define("fset", function(n)
		return pick({ { [1] = true, [2] = true }, {}, { [0] = true } }, n)
	end)
	define("ft", function(n)
		return number(n), text(n)
	end)
	define("en", function(n)
		return pick({ 0, 5, 6 }, n)
	end)
	define("tg", text)
	define("use", function() end)
	env.same = function(x)
		return x
	end
	env.E = setmetatable({ A = 0, B = 5, C = 6 }, { __index = { [0] = "A", [5] = "B", [6] = "C" } })
	local turns = 0
	env.stop = function()
		turns += 1
		return turns > 40
	end
end
