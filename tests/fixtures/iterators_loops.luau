-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
-- Loops, spreads and patterns over what has an iterator of its own. Its `return` is called when a loop ends early, and only then.
local said = {}
local function show(name, f)
	said = {}
	local ok, value = pcall(f)
	print(name, if ok then `{value}` else `threw {value}`, "|", table.concat(said, " "))
end
-- Counts to `last`, and has nothing to close.
local Count
do
	Count = setmetatable({}, {
		__tostring = function()
			return "Count"
		end,
	})
	Count.__index = Count
	function Count.new(...)
		local self = setmetatable({}, Count)
		return self:constructor(...) or self
	end
	function Count:constructor(last)
		self.last = last
		self.at = 0
	end
	function Count:next()
		self.at += 1
		return if self.at > self.last then {
			done = true,
			value = nil,
		} else {
			done = false,
			value = self.at,
		}
	end
	Count["@@iterator"] = function(self)
		return self
	end
end
-- The same, and says when it is closed. `fails` is where `next` throws.
local Closes
do
	Closes = setmetatable({}, {
		__tostring = function()
			return "Closes"
		end,
	})
	Closes.__index = Closes
	function Closes.new(...)
		local self = setmetatable({}, Closes)
		return self:constructor(...) or self
	end
	function Closes:constructor(name, last, fails, stays)
		if fails == nil then
			fails = 0
		end
		if stays == nil then
			stays = false
		end
		self.name = name
		self.last = last
		self.fails = fails
		self.stays = stays
		self.at = 0
	end
	function Closes:next()
		self.at += 1
		if self.at == self.fails then
			error({
				why = `next {self.at}`,
			})
		end
		return if self.at > self.last then {
			done = true,
			value = nil,
		} else {
			done = false,
			value = self.at,
		}
	end
	Closes["return"] = function(self)
		local _exp = said
		table.insert(_exp, `close {self.name} at {self.at}`)
		if self.stays then
			error({
				why = "return",
			})
		end
		return {
			done = true,
			value = nil,
		}
	end
	Closes["@@iterator"] = function(self)
		return self
	end
end
local Bag
do
	Bag = setmetatable({}, {
		__tostring = function()
			return "Bag"
		end,
	})
	Bag.__index = Bag
	function Bag.new(...)
		local self = setmetatable({}, Bag)
		return self:constructor(...) or self
	end
	function Bag:constructor(items)
		self.items = items
	end
	Bag["@@iterator"] = function(self)
		return TS.generator(function()
			for _, item in self.items do
				coroutine.yield(item)
			end
		end)
	end
end
-- What is thrown is an object, as a text would get its place in front.
local why = function(f)
	local ok, problem = pcall(f)
	return if ok then "nothing" else problem.why
end
-- A type that does not say whether there is a `return`.
show("to its end", function()
	local sum = 0
	local _iterable = Count.new(4)
	local _iterator = _iterable["@@iterator"](_iterable)
	local _next = _iterator.next
	while true do
		local _result = _next(_iterator)
		if _result.done then
			break
		end
		local n = _result.value
		sum += n
	end
	return sum
end)
show("to its end, with a `return`", function()
	local sum = 0
	local _iterable = Closes.new("a", 4)
	local _iterator = _iterable["@@iterator"](_iterable)
	local _next = _iterator.next
	local _close = _iterator["return"]
	local _inside = false
	local _success, _problem = pcall(function()
		while true do
			_inside = false
			local _result = _next(_iterator)
			if _result.done then
				return nil
			end
			_inside = true
			local n = _result.value
			sum += n
		end
	end)
	if not _success then
		if _inside then
			pcall(_close, _iterator)
		end
		error(_problem, 0)
	end
	return sum
end)
show("break", function()
	local sum = 0
	local _iterable = Closes.new("a", 4)
	local _iterator = _iterable["@@iterator"](_iterable)
	local _next = _iterator.next
	local _close = _iterator["return"]
	local _inside = false
	local _success, _exit = pcall(function()
		while true do
			_inside = false
			local _result = _next(_iterator)
			if _result.done then
				return nil
			end
			_inside = true
			local n = _result.value
			if n == 3 then
				break
			end
			sum += n
		end
		return true
	end)
	if not _success then
		if _inside then
			pcall(_close, _iterator)
		end
		error(_exit, 0)
	end
	if _exit then
		_close(_iterator)
	end
	return sum
end)
show("break without a `return`", function()
	local sum = 0
	local _iterable = Count.new(4)
	local _iterator = _iterable["@@iterator"](_iterable)
	local _next = _iterator.next
	while true do
		local _result = _next(_iterator)
		if _result.done then
			break
		end
		local n = _result.value
		if n == 3 then
			break
		end
		sum += n
	end
	return sum
end)
show("continue", function()
	local sum = 0
	local _iterable = Closes.new("a", 5)
	local _iterator = _iterable["@@iterator"](_iterable)
	local _next = _iterator.next
	local _close = _iterator["return"]
	local _inside = false
	local _success, _problem = pcall(function()
		while true do
			_inside = false
			local _result = _next(_iterator)
			if _result.done then
				return nil
			end
			_inside = true
			local n = _result.value
			if n % 2 == 0 then
				continue
			end
			sum += n
		end
	end)
	if not _success then
		if _inside then
			pcall(_close, _iterator)
		end
		error(_problem, 0)
	end
	return sum
end)
show("continue without a `return`", function()
	local sum = 0
	local _iterable = Count.new(5)
	local _iterator = _iterable["@@iterator"](_iterable)
	local _next = _iterator.next
	while true do
		local _result = _next(_iterator)
		if _result.done then
			break
		end
		local n = _result.value
		if n % 2 == 0 then
			continue
		end
		sum += n
	end
	return sum
end)
show("return", function()
	local _iterable = Closes.new("a", 4)
	local _iterator = _iterable["@@iterator"](_iterable)
	local _next = _iterator.next
	local _close = _iterator["return"]
	local _inside = false
	local _success, _exit, _returns = pcall(function()
		while true do
			_inside = false
			local _result = _next(_iterator)
			if _result.done then
				return nil
			end
			_inside = true
			local n = _result.value
			if n == 2 then
				return TS.TRY_RETURN, table.pack(`gave {n}`)
			end
		end
	end)
	if not _success then
		if _inside then
			pcall(_close, _iterator)
		end
		error(_exit, 0)
	end
	if _exit then
		_close(_iterator)
		return unpack(_returns, 1, _returns.n)
	end
	return "none"
end)
show("return without a value", function()
	local run = function()
		local _iterable = Closes.new("a", 4)
		local _iterator = _iterable["@@iterator"](_iterable)
		local _next = _iterator.next
		local _close = _iterator["return"]
		local _inside = false
		local _success, _exit, _returns = pcall(function()
			while true do
				_inside = false
				local _result = _next(_iterator)
				if _result.done then
					return nil
				end
				_inside = true
				local n = _result.value
				if n == 2 then
					return TS.TRY_RETURN, table.pack(nil)
				end
				table.insert(said, `{n}`)
			end
		end)
		if not _success then
			if _inside then
				pcall(_close, _iterator)
			end
			error(_exit, 0)
		end
		if _exit then
			_close(_iterator)
			return unpack(_returns, 1, _returns.n)
		end
		table.insert(said, "not here")
	end
	return run() == nil
end)
show("return that finds nothing", function()
	local _iterable = Closes.new("a", 4)
	local _iterator = _iterable["@@iterator"](_iterable)
	local _next = _iterator.next
	local _close = _iterator["return"]
	local _inside = false
	local _success, _exit, _returns = pcall(function()
		while true do
			_inside = false
			local _result = _next(_iterator)
			if _result.done then
				return nil
			end
			_inside = true
			local n = _result.value
			if n == 9 then
				return TS.TRY_RETURN, table.pack(`gave {n}`)
			end
		end
	end)
	if not _success then
		if _inside then
			pcall(_close, _iterator)
		end
		error(_exit, 0)
	end
	if _exit then
		_close(_iterator)
		return unpack(_returns, 1, _returns.n)
	end
	return "none"
end)
show("what `return` gives comes first", function()
	local give = function()
		table.insert(said, "value")
		return 7
	end
	local _iterable = Closes.new("a", 4)
	local _iterator = _iterable["@@iterator"](_iterable)
	local _next = _iterator.next
	local _close = _iterator["return"]
	local _inside = false
	local _success, _exit, _returns = pcall(function()
		while true do
			_inside = false
			local _result = _next(_iterator)
			if _result.done then
				return nil
			end
			_inside = true
			local n = _result.value
			return TS.TRY_RETURN, table.pack(give() + n)
		end
	end)
	if not _success then
		if _inside then
			pcall(_close, _iterator)
		end
		error(_exit, 0)
	end
	if _exit then
		_close(_iterator)
		return unpack(_returns, 1, _returns.n)
	end
	return 0
end)
show("break and return", function()
	local run = function(to)
		local _iterable = Closes.new(`to {to}`, 4)
		local _iterator = _iterable["@@iterator"](_iterable)
		local _next = _iterator.next
		local _close = _iterator["return"]
		local _inside = false
		local _success, _exit, _returns = pcall(function()
			while true do
				_inside = false
				local _result = _next(_iterator)
				if _result.done then
					return nil
				end
				_inside = true
				local n = _result.value
				if n == to then
					break
				end
				if n == 2 then
					return TS.TRY_RETURN, table.pack("returned")
				end
			end
			return true
		end)
		if not _success then
			if _inside then
				pcall(_close, _iterator)
			end
			error(_exit, 0)
		end
		if _exit then
			_close(_iterator)
			if _returns then
				return unpack(_returns, 1, _returns.n)
			end
		end
		return "left"
	end
	return table.concat({ run(1), run(3), run(9) }, ",")
end)
show("several values", function()
	local run = function()
		local _iterable = Closes.new("a", 4)
		local _iterator = _iterable["@@iterator"](_iterable)
		local _next = _iterator.next
		local _close = _iterator["return"]
		local _inside = false
		local _success, _exit, _returns = pcall(function()
			while true do
				_inside = false
				local _result = _next(_iterator)
				if _result.done then
					return nil
				end
				_inside = true
				local n = _result.value
				return TS.TRY_RETURN, table.pack(n, nil, "last")
			end
		end)
		if not _success then
			if _inside then
				pcall(_close, _iterator)
			end
			error(_exit, 0)
		end
		if _exit then
			_close(_iterator)
			return unpack(_returns, 1, _returns.n)
		end
		return 0, nil, ""
	end
	local first, _, last = run()
	return `{first} {last}`
end)
show("an error in the body", function()
	return why(function()
		local _iterable = Closes.new("a", 4)
		local _iterator = _iterable["@@iterator"](_iterable)
		local _next = _iterator.next
		local _close = _iterator["return"]
		local _inside = false
		local _success, _problem = pcall(function()
			while true do
				_inside = false
				local _result = _next(_iterator)
				if _result.done then
					return nil
				end
				_inside = true
				local n = _result.value
				if n == 2 then
					error({
						why = `body {n}`,
					})
				end
			end
		end)
		if not _success then
			if _inside then
				pcall(_close, _iterator)
			end
			error(_problem, 0)
		end
	end)
end)
show("an error in `next`", function()
	return why(function()
		local _iterable = Closes.new("a", 4, 3)
		local _iterator = _iterable["@@iterator"](_iterable)
		local _next = _iterator.next
		local _close = _iterator["return"]
		local _inside = false
		local _success, _problem = pcall(function()
			while true do
				_inside = false
				local _result = _next(_iterator)
				if _result.done then
					return nil
				end
				_inside = true
				local n = _result.value
				table.insert(said, `{n}`)
			end
		end)
		if not _success then
			if _inside then
				pcall(_close, _iterator)
			end
			error(_problem, 0)
		end
	end)
end)
show("an error in `return` after a break", function()
	return why(function()
		local _iterable = Closes.new("a", 4, 0, true)
		local _iterator = _iterable["@@iterator"](_iterable)
		local _next = _iterator.next
		local _close = _iterator["return"]
		local _inside = false
		local _success, _exit = pcall(function()
			while true do
				_inside = false
				local _result = _next(_iterator)
				if _result.done then
					return nil
				end
				_inside = true
				local _ = _result.value
				break
			end
			return true
		end)
		if not _success then
			if _inside then
				pcall(_close, _iterator)
			end
			error(_exit, 0)
		end
		if _exit then
			_close(_iterator)
		end
	end)
end)
show("an error in `return` after a return", function()
	return why(function()
		local _iterable = Closes.new("a", 4, 0, true)
		local _iterator = _iterable["@@iterator"](_iterable)
		local _next = _iterator.next
		local _close = _iterator["return"]
		local _inside = false
		local _success, _exit, _returns = pcall(function()
			while true do
				_inside = false
				local _result = _next(_iterator)
				if _result.done then
					return nil
				end
				_inside = true
				local n = _result.value
				if n > 1 then
					return TS.TRY_RETURN, table.pack(nil)
				end
			end
		end)
		if not _success then
			if _inside then
				pcall(_close, _iterator)
			end
			error(_exit, 0)
		end
		if _exit then
			_close(_iterator)
			return unpack(_returns, 1, _returns.n)
		end
	end)
end)
show("an error in both", function()
	return why(function()
		local _iterable = Closes.new("a", 4, 0, true)
		local _iterator = _iterable["@@iterator"](_iterable)
		local _next = _iterator.next
		local _close = _iterator["return"]
		local _inside = false
		local _success, _problem = pcall(function()
			while true do
				_inside = false
				local _result = _next(_iterator)
				if _result.done then
					return nil
				end
				_inside = true
				local n = _result.value
				error({
					why = `body {n}`,
				})
			end
		end)
		if not _success then
			if _inside then
				pcall(_close, _iterator)
			end
			error(_problem, 0)
		end
	end)
end)
show("an error in the pattern of the loop", function()
	return why(function()
		local fail = function()
			error({
				why = "default",
			})
		end
		local Pairs
		do
			Pairs = setmetatable({}, {
				__tostring = function()
					return "Pairs"
				end,
			})
			Pairs.__index = Pairs
			function Pairs.new(...)
				local self = setmetatable({}, Pairs)
				return self:constructor(...) or self
			end
			function Pairs:constructor()
			end
			function Pairs:next()
				return {
					done = false,
					value = {},
				}
			end
			Pairs["return"] = function(self)
				table.insert(said, "closed")
				return {
					done = true,
					value = nil,
				}
			end
			Pairs["@@iterator"] = function(self)
				return self
			end
		end
		local _iterable = Pairs.new()
		local _iterator = _iterable["@@iterator"](_iterable)
		local _next = _iterator.next
		local _close = _iterator["return"]
		local _inside = false
		local _success, _problem = pcall(function()
			while true do
				_inside = false
				local _result = _next(_iterator)
				if _result.done then
					return nil
				end
				_inside = true
				local _binding = _result.value
				local n = _binding.n
				if n == nil then
					n = fail()
				end
				table.insert(said, `{n}`)
			end
		end)
		if not _success then
			if _inside then
				pcall(_close, _iterator)
			end
			error(_problem, 0)
		end
	end)
end)
show("the body yields", function()
	local function each(from)
		return TS.generator(function()
			local _iterator = from["@@iterator"](from)
			local _next = _iterator.next
			local _close = _iterator["return"]
			local _inside = false
			local _loop = function()
				while true do
					_inside = false
					local _result = _next(_iterator)
					if _result.done then
						return nil
					end
					_inside = true
					local n = _result.value
					if n == 3 then
						return TS.TRY_RETURN, table.pack("cut")
					end
					local got = coroutine.yield(n)
					table.insert(said, `got {got}`)
				end
			end
			local _success, _exit, _returns
			if _close == nil then
				_success = true
				_exit, _returns = _loop()
			else
				_success, _exit, _returns = pcall(_loop)
			end
			if not _success then
				if _inside then
					pcall(_close, _iterator)
				end
				error(_exit, 0)
			end
			if _exit then
				if _close ~= nil then
					_close(_iterator)
				end
				return unpack(_returns, 1, _returns.n)
			end
			return "end"
		end)
	end
	local all = function(from)
		local run = each(from)
		local texts = {}
		local turn = run.next()
		while not turn.done do
			table.insert(texts, `{turn.value}`)
			turn = run.next(`after {turn.value}`)
		end
		return `{table.concat(texts, "")} {turn.value}`
	end
	return table.concat({ all(Closes.new("a", 5)), all(Closes.new("b", 2)), all(Count.new(5)), all(Count.new(1)) }, ",")
end)
show("a loop in it", function()
	local seen = {}
	local _iterable = Closes.new("a", 3)
	local _iterator = _iterable["@@iterator"](_iterable)
	local _next = _iterator.next
	local _close = _iterator["return"]
	local _inside = false
	local _success, _exit = pcall(function()
		while true do
			_inside = false
			local _result = _next(_iterator)
			if _result.done then
				return nil
			end
			_inside = true
			local n = _result.value
			for _, m in { 1, 2, 3 } do
				if m == 2 then
					continue
				end
				if m == 3 then
					break
				end
				table.insert(seen, `{n}{m}`)
			end
			for i = 0, 8 do
				if i == 1 then
					break
				end
				table.insert(seen, `i{i}`)
			end
			if n == 2 then
				break
			end
		end
		return true
	end)
	if not _success then
		if _inside then
			pcall(_close, _iterator)
		end
		error(_exit, 0)
	end
	if _exit then
		_close(_iterator)
	end
	return table.concat(seen, " ")
end)
show("one in it, too", function()
	local seen = {}
	local _iterable = Closes.new("out", 3)
	local _iterator = _iterable["@@iterator"](_iterable)
	local _next = _iterator.next
	local _close = _iterator["return"]
	local _inside = false
	local _success, _problem = pcall(function()
		while true do
			_inside = false
			local _result = _next(_iterator)
			if _result.done then
				return nil
			end
			_inside = true
			local n = _result.value
			local _iterable_1 = Closes.new(`in {n}`, 3)
			local _iterator_1 = _iterable_1["@@iterator"](_iterable_1)
			local _next_1 = _iterator_1.next
			local _close_1 = _iterator_1["return"]
			local _inside_1 = false
			local _success_1, _exit = pcall(function()
				while true do
					_inside_1 = false
					local _result_1 = _next_1(_iterator_1)
					if _result_1.done then
						return nil
					end
					_inside_1 = true
					local m = _result_1.value
					if m == 2 then
						break
					end
					table.insert(seen, `{n}{m}`)
				end
				return true
			end)
			if not _success_1 then
				if _inside_1 then
					pcall(_close_1, _iterator_1)
				end
				error(_exit, 0)
			end
			if _exit then
				_close_1(_iterator_1)
			end
			if n == 2 then
				continue
			end
			table.insert(seen, `after {n}`)
		end
	end)
	if not _success then
		if _inside then
			pcall(_close, _iterator)
		end
		error(_problem, 0)
	end
	return table.concat(seen, " ")
end)
show("return through two", function()
	local _iterable = Closes.new("out", 3)
	local _iterator = _iterable["@@iterator"](_iterable)
	local _next = _iterator.next
	local _close = _iterator["return"]
	local _inside = false
	local _success, _exit, _returns = pcall(function()
		while true do
			_inside = false
			local _result = _next(_iterator)
			if _result.done then
				return nil
			end
			_inside = true
			local n = _result.value
			local _iterable_1 = Closes.new("in", 3)
			local _iterator_1 = _iterable_1["@@iterator"](_iterable_1)
			local _next_1 = _iterator_1.next
			local _close_1 = _iterator_1["return"]
			local _inside_1 = false
			local _success_1, _exit_1, _returns_1 = pcall(function()
				while true do
					_inside_1 = false
					local _result_1 = _next_1(_iterator_1)
					if _result_1.done then
						return nil
					end
					_inside_1 = true
					local m = _result_1.value
					if n + m == 3 then
						return TS.TRY_RETURN, table.pack(`{n}{m}`)
					end
				end
			end)
			if not _success_1 then
				if _inside_1 then
					pcall(_close_1, _iterator_1)
				end
				error(_exit_1, 0)
			end
			if _exit_1 then
				_close_1(_iterator_1)
				return _exit_1, _returns_1
			end
		end
	end)
	if not _success then
		if _inside then
			pcall(_close, _iterator)
		end
		error(_exit, 0)
	end
	if _exit then
		_close(_iterator)
		return unpack(_returns, 1, _returns.n)
	end
	return "none"
end)
show("return from a list in it", function()
	local _iterable = Closes.new("out", 3)
	local _iterator = _iterable["@@iterator"](_iterable)
	local _next = _iterator.next
	local _close = _iterator["return"]
	local _inside = false
	local _success, _exit, _returns = pcall(function()
		while true do
			_inside = false
			local _result = _next(_iterator)
			if _result.done then
				return nil
			end
			_inside = true
			local n = _result.value
			for _, m in { 5, 6 } do
				if m == 6 then
					return TS.TRY_RETURN, table.pack(`{n}{m}`)
				end
			end
		end
	end)
	if not _success then
		if _inside then
			pcall(_close, _iterator)
		end
		error(_exit, 0)
	end
	if _exit then
		_close(_iterator)
		return unpack(_returns, 1, _returns.n)
	end
	return "none"
end)
show("an error through two", function()
	return why(function()
		local _iterable = Closes.new("out", 3)
		local _iterator = _iterable["@@iterator"](_iterable)
		local _next = _iterator.next
		local _close = _iterator["return"]
		local _inside = false
		local _success, _problem = pcall(function()
			while true do
				_inside = false
				local _result = _next(_iterator)
				if _result.done then
					return nil
				end
				_inside = true
				local _ = _result.value
				local _iterable_1 = Closes.new("in", 3)
				local _iterator_1 = _iterable_1["@@iterator"](_iterable_1)
				local _next_1 = _iterator_1.next
				local _close_1 = _iterator_1["return"]
				local _inside_1 = false
				local _success_1, _problem_1 = pcall(function()
					while true do
						_inside_1 = false
						local _result_1 = _next_1(_iterator_1)
						if _result_1.done then
							return nil
						end
						_inside_1 = true
						local _ = _result_1.value
						error({
							why = "deep",
						})
					end
				end)
				if not _success_1 then
					if _inside_1 then
						pcall(_close_1, _iterator_1)
					end
					error(_problem_1, 0)
				end
			end
		end)
		if not _success then
			if _inside then
				pcall(_close, _iterator)
			end
			error(_problem, 0)
		end
	end)
end)
show("a switch in it", function()
	local seen = {}
	local _iterable = Closes.new("a", 5)
	local _iterator = _iterable["@@iterator"](_iterable)
	local _next = _iterator.next
	local _close = _iterator["return"]
	local _inside = false
	local _success, _exit, _returns = pcall(function()
		while true do
			_inside = false
			local _result = _next(_iterator)
			if _result.done then
				return nil
			end
			_inside = true
			local n = _result.value
			if n == 1 then
				table.insert(seen, "one")
			elseif n == 2 then
				continue
			elseif n == 4 then
				return TS.TRY_RETURN, table.pack(`{table.concat(seen, " ")}, four`)
			else
				table.insert(seen, "other")
			end
			table.insert(seen, "after")
		end
	end)
	if not _success then
		if _inside then
			pcall(_close, _iterator)
		end
		error(_exit, 0)
	end
	if _exit then
		_close(_iterator)
		return unpack(_returns, 1, _returns.n)
	end
	return "end"
end)
show("in a `try`", function()
	local seen = {}
	local run = function(how)
		for _, turn in { 1, 2 } do
			local _exitType, _returns = TS.try(function()
				local _iterable = Closes.new(how, 3)
				local _iterator = _iterable["@@iterator"](_iterable)
				local _next = _iterator.next
				local _close = _iterator["return"]
				local _inside = false
				local _success, _exit, _returns_1 = pcall(function()
					while true do
						_inside = false
						local _result = _next(_iterator)
						if _result.done then
							return nil
						end
						_inside = true
						local n = _result.value
						if how == "break" then
							break
						end
						if how == "return" then
							return TS.TRY_RETURN, table.pack(`returned {n}`)
						end
						if how == "throw" then
							error({
								why = "thrown",
							})
						end
					end
					return true
				end)
				if not _success then
					if _inside then
						pcall(_close, _iterator)
					end
					error(_exit, 0)
				end
				if _exit then
					_close(_iterator)
					if _returns_1 then
						return _exit, _returns_1
					end
				end
				if turn == 1 then
					return TS.TRY_CONTINUE
				end
				table.insert(seen, `{how} {turn}`)
			end, function(e)
				return TS.TRY_RETURN, table.pack(e.why)
			end, function()
				table.insert(seen, "finally")
			end)
			if _exitType == TS.TRY_RETURN then
				return unpack(_returns, 1, _returns.n)
			elseif _exitType then
				continue
			end
		end
		return "end"
	end
	local _array = { run("break"), run("return"), run("throw"), run("end") }
	local _length = #_array
	table.move(seen, 1, #seen, _length + 1, _array)
	return table.concat(_array, ",")
end)
show("a `try` in it", function()
	local seen = {}
	local run = function(how)
		local _iterable = Closes.new(how, 3)
		local _iterator = _iterable["@@iterator"](_iterable)
		local _next = _iterator.next
		local _close = _iterator["return"]
		local _inside = false
		local _success, _exit, _returns = pcall(function()
			while true do
				_inside = false
				local _result = _next(_iterator)
				if _result.done then
					return nil
				end
				_inside = true
				local n = _result.value
				local _exitType, _returns_1 = TS.try(function()
					if how == "break" then
						return TS.TRY_BREAK
					end
					if how == "return" then
						return TS.TRY_RETURN, table.pack(`returned {n}`)
					end
					if how == "continue" then
						return TS.TRY_CONTINUE
					end
					error({
						why = `caught {n}`,
					})
				end, function(e)
					table.insert(seen, e.why)
				end, function()
					table.insert(seen, "finally")
				end)
				if _exitType == TS.TRY_RETURN then
					return _exitType, _returns_1
				elseif _exitType == TS.TRY_BREAK then
					break
				elseif _exitType then
					continue
				end
				table.insert(seen, "after")
			end
			return true
		end)
		if not _success then
			if _inside then
				pcall(_close, _iterator)
			end
			error(_exit, 0)
		end
		if _exit then
			_close(_iterator)
			if _returns then
				return unpack(_returns, 1, _returns.n)
			end
		end
		return "end"
	end
	local _array = { run("break"), run("return"), run("continue"), run("throw") }
	local _length = #_array
	table.move(seen, 1, #seen, _length + 1, _array)
	return table.concat(_array, ",")
end)
show("functions that keep the value", function()
	local kept = {}
	local _iterable = Closes.new("a", 3)
	local _iterator = _iterable["@@iterator"](_iterable)
	local _next = _iterator.next
	local _close = _iterator["return"]
	local _inside = false
	local _success, _problem = pcall(function()
		while true do
			_inside = false
			local _result = _next(_iterator)
			if _result.done then
				return nil
			end
			_inside = true
			local n = _result.value
			table.insert(kept, function()
				return n
			end)
		end
	end)
	if not _success then
		if _inside then
			pcall(_close, _iterator)
		end
		error(_problem, 0)
	end
	local last = 0
	local _iterable_1 = Count.new(2)
	local _iterator_1 = _iterable_1["@@iterator"](_iterable_1)
	local _next_1 = _iterator_1.next
	while true do
		local _result = _next_1(_iterator_1)
		if _result.done then
			break
		end
		last = _result.value
		table.insert(kept, function()
			return last
		end)
	end
	local _arg0 = function(f)
		return f()
	end
	-- ▼ ReadonlyArray.map ▼
	local _newValue = table.create(#kept)
	for _k, _v in kept do
		_newValue[_k] = _arg0(_v, _k - 1, kept)
	end
	-- ▲ ReadonlyArray.map ▲
	return table.concat(_newValue, ",")
end)
show("a generator from the class", function()
	local seen = {}
	local _iterable = Bag.new({ "x", "y", "z" })
	local _next = _iterable["@@iterator"](_iterable).next
	for _result in _next do
		if _result.done then
			break
		end
		local item = _result.value
		if item == "z" then
			break
		end
		table.insert(seen, item)
	end
	return table.concat(seen, ",")
end)
show("of an object", function()
	local evens = {
		["@@iterator"] = function(self)
			return TS.generator(function()
				do
					local n = 0
					local _shouldIncrement = false
					while true do
						if _shouldIncrement then
							n += 2
						else
							_shouldIncrement = true
						end
						coroutine.yield(n)
					end
				end
			end)
		end,
	}
	local sum = 0
	local _own = evens["@@iterator"]
	local _iterator = evens
	if _own then
		_iterator = _own(evens)
	end
	local _next = _iterator.next
	for _result in _next do
		if _result.done then
			break
		end
		local n = _result.value
		if n > 6 then
			break
		end
		sum += n
	end
	return sum
end)
show("an object with functions", function()
	local from = function(last)
		local at = 0
		return {
			["@@iterator"] = function()
				return {
					next = function()
						at += 1
						return if at > last then {
							done = true,
							value = nil,
						} else {
							done = false,
							value = at,
						}
					end,
					["return"] = function()
						table.insert(said, `closed at {at}`)
						return {
							done = true,
							value = nil,
						}
					end,
				}
			end,
		}
	end
	local sum = 0
	local _iterable = from(5)
	local _iterator = _iterable["@@iterator"]()
	local _next = _iterator.next
	local _close = _iterator["return"]
	local _inside = false
	local _success, _exit = pcall(function()
		while true do
			_inside = false
			local _result = _next()
			if _result.done then
				return nil
			end
			_inside = true
			local n = _result.value
			if n == 4 then
				break
			end
			sum += n
		end
		return true
	end)
	if not _success then
		if _inside then
			pcall(_close)
		end
		error(_exit, 0)
	end
	if _exit then
		_close()
	end
	local _array = {}
	local _length = #_array
	local _iterable_1 = from(3)
	local _next_1 = _iterable_1["@@iterator"]().next
	while true do
		local _result = _next_1()
		if _result.done then
			break
		end
		_length += 1
		_array[_length] = _result.value
	end
	return sum + #_array
end)
show("behind a type without a `return`", function()
	local run = function(from, to)
		local sum = 0
		local _own = from["@@iterator"]
		local _iterator = from
		if _own then
			_iterator = _own(from)
		end
		local _next = _iterator.next
		local _close = _iterator["return"]
		local _inside = false
		local _loop = function()
			while true do
				_inside = false
				local _result = if _own then _next(_iterator) else _next()
				if _result.done then
					return nil
				end
				_inside = true
				local n = _result.value
				if n == to then
					break
				end
				sum += n
			end
			return true
		end
		local _success, _exit
		if _close == nil then
			_success = true
			_exit = _loop()
		else
			_success, _exit = pcall(_loop)
		end
		if not _success then
			if _inside then
				pcall(_close, _iterator)
			end
			error(_exit, 0)
		end
		if _exit then
			if _close ~= nil then
				_close(_iterator)
			end
		end
		return sum
	end
	return table.concat({ run(Closes.new("a", 4), 3), run(Count.new(4), 3), run(Closes.new("b", 2), 3) }, ",")
end)
show("behind a type without a `return`, returned from", function()
	local run = function(from, to)
		local _own = from["@@iterator"]
		local _iterator = from
		if _own then
			_iterator = _own(from)
		end
		local _next = _iterator.next
		local _close = _iterator["return"]
		local _inside = false
		local _loop = function()
			while true do
				_inside = false
				local _result = if _own then _next(_iterator) else _next()
				if _result.done then
					return nil
				end
				_inside = true
				local n = _result.value
				if n == to then
					return TS.TRY_RETURN, table.pack(n * 10)
				end
			end
		end
		local _success, _exit, _returns
		if _close == nil then
			_success = true
			_exit, _returns = _loop()
		else
			_success, _exit, _returns = pcall(_loop)
		end
		if not _success then
			if _inside then
				pcall(_close, _iterator)
			end
			error(_exit, 0)
		end
		if _exit then
			if _close ~= nil then
				_close(_iterator)
			end
			return unpack(_returns, 1, _returns.n)
		end
		return 0
	end
	return table.concat({ run(Closes.new("a", 4), 3), run(Count.new(4), 3), run(Count.new(1), 3) }, ",")
end)
show("one that may have it", function()
	local run = function(from)
		local _own = from["@@iterator"]
		local _iterator = from
		if _own then
			_iterator = _own(from)
		end
		local _next = _iterator.next
		local _close = _iterator["return"]
		local _inside = false
		local _loop = function()
			while true do
				_inside = false
				local _result = if _own then _next(_iterator) else _next()
				if _result.done then
					return nil
				end
				_inside = true
				local n = _result.value
				if n == 2 then
					break
				else
					table.insert(said, `{n}`)
				end
			end
			return true
		end
		local _success, _exit
		if _close == nil then
			_success = true
			_exit = _loop()
		else
			_success, _exit = pcall(_loop)
		end
		if not _success then
			if _inside then
				pcall(_close, _iterator)
			end
			error(_exit, 0)
		end
		if _exit then
			if _close ~= nil then
				_close(_iterator)
			end
		end
	end
	run(Closes.new("a", 4))
	run(Count.new(4))
	return why(function()
		local _iterable = Closes.new("b", 4)
		local _own = _iterable["@@iterator"]
		local _iterator = _iterable
		if _own then
			_iterator = _own(_iterable)
		end
		local _next = _iterator.next
		local _close = _iterator["return"]
		local _inside = false
		local _loop = function()
			while true do
				_inside = false
				local _result = if _own then _next(_iterator) else _next()
				if _result.done then
					return nil
				end
				_inside = true
				local n = _result.value
				error({
					why = `body {n}`,
				})
			end
		end
		local _success, _problem
		if _close == nil then
			_success = true
			_loop()
		else
			_success, _problem = pcall(_loop)
		end
		if not _success then
			if _inside then
				pcall(_close, _iterator)
			end
			error(_problem, 0)
		end
	end)
end)
show("a type parameter", function()
	local run = function(from)
		local _iterator = from["@@iterator"](from)
		local _next = _iterator.next
		local _close = _iterator["return"]
		local _inside = false
		local _success, _exit, _returns = pcall(function()
			while true do
				_inside = false
				local _result = _next(_iterator)
				if _result.done then
					return nil
				end
				_inside = true
				local n = _result.value
				if n == 2 then
					return TS.TRY_RETURN, table.pack(n)
				end
			end
		end)
		if not _success then
			if _inside then
				pcall(_close, _iterator)
			end
			error(_exit, 0)
		end
		if _exit then
			_close(_iterator)
			return unpack(_returns, 1, _returns.n)
		end
		return 0
	end
	return run(Closes.new("a", 3))
end)
show("a list of it", function()
	local _array = { 0 }
	local _length = #_array
	local _iterable = Closes.new("a", 3)
	local _iterator = _iterable["@@iterator"](_iterable)
	local _next = _iterator.next
	while true do
		local _result = _next(_iterator)
		if _result.done then
			break
		end
		_length += 1
		_array[_length] = _result.value
	end
	local _iterable_1 = Count.new(2)
	local _iterator_1 = _iterable_1["@@iterator"](_iterable_1)
	local _next_1 = _iterator_1.next
	while true do
		local _result = _next_1(_iterator_1)
		if _result.done then
			break
		end
		_length += 1
		_array[_length] = _result.value
	end
	_array[_length + 1] = 9
	return table.concat(_array, ",")
end)
show("a list of an object's", function()
	local _array = {}
	local _length = #_array
	local _iterable = Bag.new({ 1, 2 })
	local _next = _iterable["@@iterator"](_iterable).next
	for _result in _next do
		if _result.done then
			break
		end
		_length += 1
		_array[_length] = _result.value
	end
	local _iterable_1 = Bag.new({ 3 })
	local _next_1 = _iterable_1["@@iterator"](_iterable_1).next
	for _result in _next_1 do
		if _result.done then
			break
		end
		_length += 1
		_array[_length] = _result.value
	end
	return table.concat(_array, ",")
end)
show("arguments of it", function()
	local _array = {}
	local _length = 0
	local _iterable = Closes.new("a", 4)
	local _iterator = _iterable["@@iterator"](_iterable)
	local _next = _iterator.next
	while true do
		local _result = _next(_iterator)
		if _result.done then
			break
		end
		_length += 1
		_array[_length] = _result.value
	end
	return math.max(unpack(_array)) + #{}
end)
show("a pattern", function()
	local _binding = Closes.new("a", 4)
	local _iterator = _binding["@@iterator"](_binding)
	local _next = _iterator.next
	local _result = _next(_iterator)
	local _done = _result.done
	local a = if _done then nil else _result.value
	local _value
	if not _done then
		local _result_1 = _next(_iterator)
		_done = _result_1.done
		_value = if _done then nil else _result_1.value
	end
	local b = _value
	if not _done then
		_iterator["return"](_iterator)
	end
	return a + b
end)
show("a pattern that takes all", function()
	local _binding = Closes.new("a", 4)
	local _iterator = _binding["@@iterator"](_binding)
	local _next = _iterator.next
	local _result = _next(_iterator)
	local _done = _result.done
	local a = if _done then nil else _result.value
	local _rest = {}
	if not _done then
		local _length = 0
		while true do
			local _result_1 = _next(_iterator)
			if _result_1.done then
				break
			end
			_length += 1
			_rest[_length] = _result_1.value
		end
	end
	local rest = _rest
	return `{a} of {table.concat(rest, "")}`
end)
show("a pattern that wants more", function()
	local _binding = Closes.new("a", 2)
	local _iterator = _binding["@@iterator"](_binding)
	local _next = _iterator.next
	local _result = _next(_iterator)
	local _done = _result.done
	local a = if _done then nil else _result.value
	local _value
	if not _done then
		local _result_1 = _next(_iterator)
		_done = _result_1.done
		_value = if _done then nil else _result_1.value
	end
	local b = _value
	local _value_1
	if not _done then
		local _result_1 = _next(_iterator)
		_done = _result_1.done
		_value_1 = if _done then nil else _result_1.value
	end
	local c = _value_1
	if c == nil then
		c = 9
	end
	if not _done then
		_iterator["return"](_iterator)
	end
	return table.concat({ a, b, c }, ",")
end)
show("a pattern that ends with it", function()
	local _binding = Closes.new("a", 2)
	local _iterator = _binding["@@iterator"](_binding)
	local _next = _iterator.next
	local _result = _next(_iterator)
	local _done = _result.done
	local a = if _done then nil else _result.value
	local _value
	if not _done then
		local _result_1 = _next(_iterator)
		_done = _result_1.done
		_value = if _done then nil else _result_1.value
	end
	local b = _value
	if not _done then
		_iterator["return"](_iterator)
	end
	return a + b
end)
show("a pattern that assigns", function()
	local a = 0
	local b = 0
	local _binding = Closes.new("a", 4)
	local _iterator = _binding["@@iterator"](_binding)
	local _next = _iterator.next
	local _result = _next(_iterator)
	local _done = _result.done
	a = if _done then nil else _result.value
	if not _done then
		local _result_1 = _next(_iterator)
		_done = _result_1.done
	end
	local _value
	if not _done then
		local _result_1 = _next(_iterator)
		_done = _result_1.done
		_value = if _done then nil else _result_1.value
	end
	b = _value
	if not _done then
		_iterator["return"](_iterator)
	end
	return `{a}{b}`
end)
show("a pattern of a generator", function()
	local _binding = Bag.new({ "x", "y", "z" })
	local _next = _binding["@@iterator"](_binding).next
	local _result = _next()
	local _done = _result.done
	local a = if _done then nil else _result.value
	local _value
	if not _done then
		local _result_1 = _next()
		_done = _result_1.done
		_value = if _done then nil else _result_1.value
	end
	local b = _value
	return a .. b
end)
show("a pattern behind a type without a `return`", function()
	local _binding = Closes.new("a", 4)
	local _own = _binding["@@iterator"]
	local _iterator = _binding
	if _own then
		_iterator = _own(_binding)
	end
	local _next = _iterator.next
	local _result = if _own then _next(_iterator) else _next()
	local _done = _result.done
	local a = if _done then nil else _result.value
	if not _done then
		local _close = _iterator["return"]
		if _close ~= nil then
			_close(_iterator)
		end
	end
	local _binding_1 = Count.new(4)
	local _own_1 = _binding_1["@@iterator"]
	local _iterator_1 = _binding_1
	if _own_1 then
		_iterator_1 = _own_1(_binding_1)
	end
	local _next_1 = _iterator_1.next
	local _result_1 = if _own_1 then _next_1(_iterator_1) else _next_1()
	local _done_1 = _result_1.done
	local b = if _done_1 then nil else _result_1.value
	if not _done_1 then
		local _close = _iterator_1["return"]
		if _close ~= nil then
			_close(_iterator_1)
		end
	end
	return a + b
end)
show("a parameter", function()
	local run = function(_param)
		local _iterator = _param["@@iterator"](_param)
		local _next = _iterator.next
		local _result = _next(_iterator)
		local _done = _result.done
		local a = if _done then nil else _result.value
		local _value
		if not _done then
			local _result_1 = _next(_iterator)
			_done = _result_1.done
			_value = if _done then nil else _result_1.value
		end
		local b = _value
		if not _done then
			_iterator["return"](_iterator)
		end
		return a * 10 + b
	end
	return run(Closes.new("a", 4))
end)
local early = (function()
	local _iterable = Closes.new("top", 3)
	local _iterator = _iterable["@@iterator"](_iterable)
	local _next = _iterator.next
	local _close = _iterator["return"]
	local _inside = false
	local _success, _exit, _returns = pcall(function()
		while true do
			_inside = false
			local _result = _next(_iterator)
			if _result.done then
				return nil
			end
			_inside = true
			local n = _result.value
			if n == 2 then
				return TS.TRY_RETURN, table.pack(n)
			end
		end
	end)
	if not _success then
		if _inside then
			pcall(_close, _iterator)
		end
		error(_exit, 0)
	end
	if _exit then
		_close(_iterator)
		return unpack(_returns, 1, _returns.n)
	end
	return 0
end)()
print("early", early)
local _iterable = Closes.new("file", 3)
local _iterator = _iterable["@@iterator"](_iterable)
local _next = _iterator.next
local _close = _iterator["return"]
local _inside = false
local _success, _exit = pcall(function()
	while true do
		_inside = false
		local _result = _next(_iterator)
		if _result.done then
			return nil
		end
		_inside = true
		local n = _result.value
		if n == 2 then
			break
		end
		table.insert(said, "in the file")
	end
	return true
end)
if not _success then
	if _inside then
		pcall(_close, _iterator)
	end
	error(_exit, 0)
end
if _exit then
	_close(_iterator)
end
print(table.concat(said, " "))
-- The body waits, and goes on.
local waits = TS.async(function(from, how)
	local sum = 0
	local _iterator_1 = from["@@iterator"](from)
	local _next_1 = _iterator_1.next
	local _close_1 = _iterator_1["return"]
	local _inside_1 = false
	local _loop = function()
		while true do
			_inside_1 = false
			local _result = _next_1(_iterator_1)
			if _result.done then
				return nil
			end
			_inside_1 = true
			local n = _result.value
			TS.await(TS.Promise.resolve(n))
			if n == 3 and how == "break" then
				break
			end
			if n == 3 and how == "return" then
				return TS.TRY_RETURN, table.pack(`returned {sum}`)
			end
			if n == 3 and how == "throw" then
				error({
					why = "thrown late",
				})
			end
			sum += n
			TS.await(TS.Promise.resolve(n))
		end
		return true
	end
	local _success_1, _exit_1, _returns
	if _close_1 == nil then
		_success_1 = true
		_exit_1, _returns = _loop()
	else
		_success_1, _exit_1, _returns = pcall(_loop)
	end
	if not _success_1 then
		if _inside_1 then
			pcall(_close_1, _iterator_1)
		end
		error(_exit_1, 0)
	end
	if _exit_1 then
		if _close_1 ~= nil then
			_close_1(_iterator_1)
		end
		if _returns then
			return unpack(_returns, 1, _returns.n)
		end
	end
	return `ended {sum}`
end)
local waiting = TS.async(function()
	for _, how in { "break", "return", "throw", "end" } do
		for _1, from in { Closes.new(how, 4), Count.new(4) } do
			said = {}
			local got = ""
			TS.try(function()
				got = TS.await(waits(from, how))
			end, function(e)
				got = e.why
			end)
			print("the body waits", how, got, "|", table.concat(said, " "))
		end
	end
end)
-- Behind the types of the library, `next` is declared as a function, which a method of a class can be too.
local Itself
do
	Itself = setmetatable({}, {
		__tostring = function()
			return "Itself"
		end,
	})
	Itself.__index = Itself
	function Itself.new(...)
		local self = setmetatable({}, Itself)
		return self:constructor(...) or self
	end
	function Itself:constructor()
		self.at = 0
	end
	function Itself:next()
		self.at += 1
		return if self.at > 3 then {
			done = true,
			value = nil,
		} else {
			done = false,
			value = self.at,
		}
	end
	Itself["return"] = function(self)
		print("closed itself")
		return {
			done = true,
			value = nil,
		}
	end
	Itself["@@iterator"] = function(self)
		return self
	end
end
local Made
do
	Made = setmetatable({}, {
		__tostring = function()
			return "Made"
		end,
	})
	Made.__index = Made
	function Made.new(...)
		local self = setmetatable({}, Made)
		return self:constructor(...) or self
	end
	function Made:constructor()
	end
	Made["@@iterator"] = function(self)
		local at = 0
		return {
			next = function()
				at += 1
				return if at > 2 then {
					done = true,
					value = nil,
				} else {
					done = false,
					value = at,
				}
			end,
		}
	end
end
local Yields
do
	Yields = setmetatable({}, {
		__tostring = function()
			return "Yields"
		end,
	})
	Yields.__index = Yields
	function Yields.new(...)
		local self = setmetatable({}, Yields)
		return self:constructor(...) or self
	end
	function Yields:constructor()
	end
	Yields["@@iterator"] = function(self)
		return TS.generator(function()
			local got = coroutine.yield(1)
			print("got", got)
			coroutine.yield(2)
		end)
	end
end
local Both
do
	Both = setmetatable({}, {
		__tostring = function()
			return "Both"
		end,
	})
	Both.__index = Both
	function Both.new(...)
		local self = setmetatable({}, Both)
		return self:constructor(...) or self
	end
	function Both:constructor()
	end
	Both["@@iterator"] = function(self)
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
		end)
	end
end
local _iterable_1 = Itself.new()
local _iterator_1 = _iterable_1["@@iterator"](_iterable_1)
local _next_1 = _iterator_1.next
local _isMethod = rawget(_iterator_1, "next") == nil
local _close_1 = _iterator_1["return"]
local _inside_1 = false
local _loop = function()
	while true do
		_inside_1 = false
		local _result = if _isMethod then _next_1(_iterator_1) else _next_1()
		if _result.done then
			return nil
		end
		_inside_1 = true
		local n = _result.value
		if n == 3 then
			break
		end
		print("itself", n)
	end
	return true
end
local _success_1, _exit_1
if _close_1 == nil then
	_success_1 = true
	_exit_1 = _loop()
else
	_success_1, _exit_1 = pcall(_loop)
end
if not _success_1 then
	if _inside_1 then
		pcall(_close_1, _iterator_1)
	end
	error(_exit_1, 0)
end
if _exit_1 then
	if _close_1 ~= nil then
		_close_1(_iterator_1)
	end
end
local _iterable_2 = Made.new()
local _own = _iterable_2["@@iterator"]
local _iterator_2 = _iterable_2
if _own then
	_iterator_2 = _own(_iterable_2)
end
local _next_2 = _iterator_2.next
local _isMethod_1 = rawget(_iterator_2, "next") == nil
local _close_2 = _iterator_2["return"]
local _inside_2 = false
local _loop_1 = function()
	while true do
		_inside_2 = false
		local _result = if _isMethod_1 then _next_2(_iterator_2) else _next_2()
		if _result.done then
			return nil
		end
		_inside_2 = true
		local n = _result.value
		print("made", n)
	end
end
local _success_2, _problem
if _close_2 == nil then
	_success_2 = true
	_loop_1()
else
	_success_2, _problem = pcall(_loop_1)
end
if not _success_2 then
	if _inside_2 then
		pcall(_close_2, _iterator_2)
	end
	error(_problem, 0)
end
local _iterable_3 = Yields.new()
local _own_1 = _iterable_3["@@iterator"]
local _iterator_3 = _iterable_3
if _own_1 then
	_iterator_3 = _own_1(_iterable_3)
end
local _next_3 = _iterator_3.next
local _isMethod_2 = rawget(_iterator_3, "next") == nil
local _close_3 = _iterator_3["return"]
local _inside_3 = false
local _loop_2 = function()
	while true do
		_inside_3 = false
		local _result = if _isMethod_2 then _next_3(_iterator_3) else _next_3()
		if _result.done then
			return nil
		end
		_inside_3 = true
		local n = _result.value
		print("yields", n)
	end
end
local _success_3, _problem_1
if _close_3 == nil then
	_success_3 = true
	_loop_2()
else
	_success_3, _problem_1 = pcall(_loop_2)
end
if not _success_3 then
	if _inside_3 then
		pcall(_close_3, _iterator_3)
	end
	error(_problem_1, 0)
end
local _iterable_4 = Both.new()
local _own_2 = _iterable_4["@@iterator"]
local _iterator_4 = _iterable_4
if _own_2 then
	_iterator_4 = _own_2(_iterable_4)
end
local _next_4 = _iterator_4.next
local _isMethod_3 = rawget(_iterator_4, "next") == nil
local _close_4 = _iterator_4["return"]
local _inside_4 = false
local _loop_3 = function()
	while true do
		_inside_4 = false
		local _result = if _isMethod_3 then _next_4(_iterator_4) else _next_4()
		if _result.done then
			return nil
		end
		_inside_4 = true
		local n = _result.value
		print("both", n)
	end
end
local _success_4, _problem_2
if _close_4 == nil then
	_success_4 = true
	_loop_3()
else
	_success_4, _problem_2 = pcall(_loop_3)
end
if not _success_4 then
	if _inside_4 then
		pcall(_close_4, _iterator_4)
	end
	error(_problem_2, 0)
end
local _array = {}
local _length = #_array
local _iterable_5 = Itself.new()
local _iterator_5 = _iterable_5["@@iterator"](_iterable_5)
local _next_5 = _iterator_5.next
local _isMethod_4 = rawget(_iterator_5, "next") == nil
while true do
	local _result = if _isMethod_4 then _next_5(_iterator_5) else _next_5()
	if _result.done then
		break
	end
	_length += 1
	_array[_length] = _result.value
end
local _iterable_6 = Made.new()
local _own_3 = _iterable_6["@@iterator"]
local _iterator_6 = _iterable_6
if _own_3 then
	_iterator_6 = _own_3(_iterable_6)
end
local _next_6 = _iterator_6.next
local _isMethod_5 = rawget(_iterator_6, "next") == nil
while true do
	local _result = if _isMethod_5 then _next_6(_iterator_6) else _next_6()
	if _result.done then
		break
	end
	_length += 1
	_array[_length] = _result.value
end
local _iterable_7 = Yields.new()
local _own_4 = _iterable_7["@@iterator"]
local _iterator_7 = _iterable_7
if _own_4 then
	_iterator_7 = _own_4(_iterable_7)
end
local _next_7 = _iterator_7.next
local _isMethod_6 = rawget(_iterator_7, "next") == nil
while true do
	local _result = if _isMethod_6 then _next_7(_iterator_7) else _next_7()
	if _result.done then
		break
	end
	_length += 1
	_array[_length] = _result.value
end
local _iterable_8 = Both.new()
local _own_5 = _iterable_8["@@iterator"]
local _iterator_8 = _iterable_8
if _own_5 then
	_iterator_8 = _own_5(_iterable_8)
end
local _next_8 = _iterator_8.next
local _isMethod_7 = rawget(_iterator_8, "next") == nil
while true do
	local _result = if _isMethod_7 then _next_8(_iterator_8) else _next_8()
	if _result.done then
		break
	end
	_length += 1
	_array[_length] = _result.value
end
print(table.concat(_array, ","))
local _binding = Itself.new()
local _iterator_9 = _binding["@@iterator"](_binding)
local _next_9 = _iterator_9.next
local _isMethod_8 = rawget(_iterator_9, "next") == nil
local _result = if _isMethod_8 then _next_9(_iterator_9) else _next_9()
local _done = _result.done
local one = if _done then nil else _result.value
local _value
if not _done then
	local _result_1 = if _isMethod_8 then _next_9(_iterator_9) else _next_9()
	_done = _result_1.done
	_value = if _done then nil else _result_1.value
end
local two = _value
if not _done then
	local _close_5 = _iterator_9["return"]
	if _close_5 ~= nil then
		_close_5(_iterator_9)
	end
end
print(one + two)
-- One of the two has a `return`, and the other makes a generator, which has none.
local Shutting
do
	Shutting = setmetatable({}, {
		__tostring = function()
			return "Shutting"
		end,
	})
	Shutting.__index = Shutting
	function Shutting.new(...)
		local self = setmetatable({}, Shutting)
		return self:constructor(...) or self
	end
	function Shutting:constructor()
	end
	Shutting["@@iterator"] = function(self)
		local at = 0
		return {
			next = function()
				at += 1
				return if at > 3 then {
					done = true,
					value = nil,
				} else {
					done = false,
					value = at,
				}
			end,
			["return"] = function()
				print("shut")
				return {
					done = true,
					value = nil,
				}
			end,
		}
	end
end
local Counting
do
	Counting = setmetatable({}, {
		__tostring = function()
			return "Counting"
		end,
	})
	Counting.__index = Counting
	function Counting.new(...)
		local self = setmetatable({}, Counting)
		return self:constructor(...) or self
	end
	function Counting:constructor()
	end
	Counting["@@iterator"] = function(self)
		return TS.generator(function()
			coroutine.yield(1)
			coroutine.yield(2)
			coroutine.yield(3)
		end)
	end
end
local function either(o, stop)
	local _iterator_10 = o["@@iterator"](o)
	local _next_10 = _iterator_10.next
	local _close_5 = _iterator_10["return"]
	local _inside_5 = false
	local _loop_4 = function()
		while true do
			_inside_5 = false
			local _result_1 = _next_10()
			if _result_1.done then
				return nil
			end
			_inside_5 = true
			local n = _result_1.value
			if n == stop then
				return TS.TRY_RETURN, table.pack(`stopped at {n}`)
			end
		end
	end
	local _success_5, _exit_2, _returns
	if _close_5 == nil then
		_success_5 = true
		_exit_2, _returns = _loop_4()
	else
		_success_5, _exit_2, _returns = pcall(_loop_4)
	end
	if not _success_5 then
		if _inside_5 then
			pcall(_close_5)
		end
		error(_exit_2, 0)
	end
	if _exit_2 then
		if _close_5 ~= nil then
			_close_5()
		end
		return unpack(_returns, 1, _returns.n)
	end
	return "went on"
end
print(either(Shutting.new(), 2), either(Counting.new(), 2), either(Shutting.new(), 5), either(Counting.new(), 5))
local function first(o)
	local _iterator_10 = o["@@iterator"](o)
	local _next_10 = _iterator_10.next
	local _result_1 = _next_10()
	local _done_1 = _result_1.done
	local n = if _done_1 then nil else _result_1.value
	if not _done_1 then
		local _close_5 = _iterator_10["return"]
		if _close_5 ~= nil then
			_close_5()
		end
	end
	return n
end
print(first(Shutting.new()), first(Counting.new()))
-- A type built on one of the library: a class has the member, and a generator does not.
local Marked
do
	Marked = setmetatable({}, {
		__tostring = function()
			return "Marked"
		end,
	})
	Marked.__index = Marked
	function Marked.new(...)
		local self = setmetatable({}, Marked)
		return self:constructor(...) or self
	end
	function Marked:constructor()
		self.label = "marked"
		self.at = 0
		self.next = function()
			self.at += 1
			return if self.at > 2 then {
				done = true,
				value = nil,
			} else {
				done = false,
				value = self.at,
			}
		end
	end
	Marked["@@iterator"] = function(self)
		return self
	end
end
local labels = function(o)
	local out = {}
	local _own_6 = o["@@iterator"]
	local _iterator_10 = o
	if _own_6 then
		_iterator_10 = _own_6(o)
	end
	local _next_10 = _iterator_10.next
	local _isMethod_9 = rawget(_iterator_10, "next") == nil
	local _close_5 = _iterator_10["return"]
	local _inside_5 = false
	local _loop_4 = function()
		while true do
			_inside_5 = false
			local _result_1 = if _isMethod_9 then _next_10(_iterator_10) else _next_10()
			if _result_1.done then
				return nil
			end
			_inside_5 = true
			local n = _result_1.value
			table.insert(out, n)
		end
	end
	local _success_5, _problem_3
	if _close_5 == nil then
		_success_5 = true
		_loop_4()
	else
		_success_5, _problem_3 = pcall(_loop_4)
	end
	if not _success_5 then
		if _inside_5 then
			pcall(_close_5, _iterator_10)
		end
		error(_problem_3, 0)
	end
	return `{o.label} {table.concat(out, ",")}`
end
local _self = Counting.new()
local generated = _self["@@iterator"](_self)
generated.label = "generated"
print(labels(Marked.new()), labels(generated))
-- Nothing is read, and it is closed all the same.
local _binding_1 = Shutting.new()
local _iterator_10 = _binding_1["@@iterator"](_binding_1)
local _next_10 = _iterator_10.next
do
	_iterator_10["return"]()
end
local _binding_2 = Shutting.new()
local _iterator_11 = _binding_2["@@iterator"](_binding_2)
local _next_11 = _iterator_11.next
do
	_iterator_11["return"]()
end
local _binding_3 = Shutting.new()
local _iterator_12 = _binding_3["@@iterator"](_binding_3)
local _next_12 = _iterator_12.next
local _result_1 = _next_12()
local _done_1 = _result_1.done
if not _done_1 then
	_iterator_12["return"]()
end
waiting()
return nil
