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
	do
		local _iterable = Closes.new("a", 4)
		local _iterator = _iterable["@@iterator"](_iterable)
		local _next = _iterator.next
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
				pcall(_iterator["return"], _iterator)
			end
			error(_problem, 0)
		end
	end
	return sum
end)
show("break", function()
	local sum = 0
	do
		local _iterable = Closes.new("a", 4)
		local _iterator = _iterable["@@iterator"](_iterable)
		local _next = _iterator.next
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
				pcall(_iterator["return"], _iterator)
			end
			error(_exit, 0)
		end
		if _exit then
			_iterator["return"](_iterator)
		end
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
	do
		local _iterable = Closes.new("a", 5)
		local _iterator = _iterable["@@iterator"](_iterable)
		local _next = _iterator.next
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
				pcall(_iterator["return"], _iterator)
			end
			error(_problem, 0)
		end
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
	do
		local _iterable = Closes.new("a", 4)
		local _iterator = _iterable["@@iterator"](_iterable)
		local _next = _iterator.next
		local _inside = false
		local _success, _exit, _value = pcall(function()
			while true do
				_inside = false
				local _result = _next(_iterator)
				if _result.done then
					return nil
				end
				_inside = true
				local n = _result.value
				if n == 2 then
					return true, `gave {n}`
				end
			end
		end)
		if not _success then
			if _inside then
				pcall(_iterator["return"], _iterator)
			end
			error(_exit, 0)
		end
		if _exit then
			_iterator["return"](_iterator)
			return _value
		end
	end
	return "none"
end)
show("return without a value", function()
	local run = function()
		do
			local _iterable = Closes.new("a", 4)
			local _iterator = _iterable["@@iterator"](_iterable)
			local _next = _iterator.next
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
						return true
					end
					table.insert(said, `{n}`)
				end
			end)
			if not _success then
				if _inside then
					pcall(_iterator["return"], _iterator)
				end
				error(_exit, 0)
			end
			if _exit then
				_iterator["return"](_iterator)
				return nil
			end
		end
		table.insert(said, "not here")
	end
	return run() == nil
end)
show("return that finds nothing", function()
	do
		local _iterable = Closes.new("a", 4)
		local _iterator = _iterable["@@iterator"](_iterable)
		local _next = _iterator.next
		local _inside = false
		local _success, _exit, _value = pcall(function()
			while true do
				_inside = false
				local _result = _next(_iterator)
				if _result.done then
					return nil
				end
				_inside = true
				local n = _result.value
				if n == 9 then
					return true, `gave {n}`
				end
			end
		end)
		if not _success then
			if _inside then
				pcall(_iterator["return"], _iterator)
			end
			error(_exit, 0)
		end
		if _exit then
			_iterator["return"](_iterator)
			return _value
		end
	end
	return "none"
end)
show("what `return` gives comes first", function()
	local give = function()
		table.insert(said, "value")
		return 7
	end
	do
		local _iterable = Closes.new("a", 4)
		local _iterator = _iterable["@@iterator"](_iterable)
		local _next = _iterator.next
		local _inside = false
		local _success, _exit, _value = pcall(function()
			while true do
				_inside = false
				local _result = _next(_iterator)
				if _result.done then
					return nil
				end
				_inside = true
				local n = _result.value
				return true, give() + n
			end
		end)
		if not _success then
			if _inside then
				pcall(_iterator["return"], _iterator)
			end
			error(_exit, 0)
		end
		if _exit then
			_iterator["return"](_iterator)
			return _value
		end
	end
	return 0
end)
show("break and return", function()
	local run = function(to)
		do
			local _iterable = Closes.new(`to {to}`, 4)
			local _iterator = _iterable["@@iterator"](_iterable)
			local _next = _iterator.next
			local _inside = false
			local _success, _exit, _value = pcall(function()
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
						return "return", "returned"
					end
				end
				return true
			end)
			if not _success then
				if _inside then
					pcall(_iterator["return"], _iterator)
				end
				error(_exit, 0)
			end
			if _exit then
				_iterator["return"](_iterator)
				if _exit == "return" then
					return _value
				end
			end
		end
		return "left"
	end
	return table.concat({ run(1), run(3), run(9) }, ",")
end)
show("several values", function()
	local run = function()
		do
			local _iterable = Closes.new("a", 4)
			local _iterator = _iterable["@@iterator"](_iterable)
			local _next = _iterator.next
			local _inside = false
			local _success, _exit, _value = pcall(function()
				while true do
					_inside = false
					local _result = _next(_iterator)
					if _result.done then
						return nil
					end
					_inside = true
					local n = _result.value
					return true, table.pack(n, nil, "last")
				end
			end)
			if not _success then
				if _inside then
					pcall(_iterator["return"], _iterator)
				end
				error(_exit, 0)
			end
			if _exit then
				_iterator["return"](_iterator)
				return unpack(_value, 1, _value.n)
			end
		end
		return 0, nil, ""
	end
	local first, _, last = run()
	return `{first} {last}`
end)
show("an error in the body", function()
	return why(function()
		do
			local _iterable = Closes.new("a", 4)
			local _iterator = _iterable["@@iterator"](_iterable)
			local _next = _iterator.next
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
					pcall(_iterator["return"], _iterator)
				end
				error(_problem, 0)
			end
		end
	end)
end)
show("an error in `next`", function()
	return why(function()
		do
			local _iterable = Closes.new("a", 4, 3)
			local _iterator = _iterable["@@iterator"](_iterable)
			local _next = _iterator.next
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
					pcall(_iterator["return"], _iterator)
				end
				error(_problem, 0)
			end
		end
	end)
end)
show("an error in `return` after a break", function()
	return why(function()
		do
			local _iterable = Closes.new("a", 4, 0, true)
			local _iterator = _iterable["@@iterator"](_iterable)
			local _next = _iterator.next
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
					pcall(_iterator["return"], _iterator)
				end
				error(_exit, 0)
			end
			if _exit then
				_iterator["return"](_iterator)
			end
		end
	end)
end)
show("an error in `return` after a return", function()
	return why(function()
		do
			local _iterable = Closes.new("a", 4, 0, true)
			local _iterator = _iterable["@@iterator"](_iterable)
			local _next = _iterator.next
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
					if n > 1 then
						return true
					end
				end
			end)
			if not _success then
				if _inside then
					pcall(_iterator["return"], _iterator)
				end
				error(_exit, 0)
			end
			if _exit then
				_iterator["return"](_iterator)
				return nil
			end
		end
	end)
end)
show("an error in both", function()
	return why(function()
		do
			local _iterable = Closes.new("a", 4, 0, true)
			local _iterator = _iterable["@@iterator"](_iterable)
			local _next = _iterator.next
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
					pcall(_iterator["return"], _iterator)
				end
				error(_problem, 0)
			end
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
		do
			local _iterable = Pairs.new()
			local _iterator = _iterable["@@iterator"](_iterable)
			local _next = _iterator.next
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
					pcall(_iterator["return"], _iterator)
				end
				error(_problem, 0)
			end
		end
	end)
end)
show("the body yields", function()
	local function each(from)
		return TS.generator(function()
			do
				local _iterator = from["@@iterator"](from)
				local _next = _iterator.next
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
							return true, "cut"
						end
						local got = coroutine.yield(n)
						table.insert(said, `got {got}`)
					end
				end
				local _success, _exit, _value
				if _iterator["return"] == nil then
					_success = true
					_exit, _value = _loop()
				else
					_success, _exit, _value = pcall(_loop)
				end
				if not _success then
					if _inside then
						pcall(_iterator["return"], _iterator)
					end
					error(_exit, 0)
				end
				if _exit then
					local _close = _iterator["return"]
					if _close ~= nil then
						_close(_iterator)
					end
					return _value
				end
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
	do
		local _iterable = Closes.new("a", 3)
		local _iterator = _iterable["@@iterator"](_iterable)
		local _next = _iterator.next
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
				pcall(_iterator["return"], _iterator)
			end
			error(_exit, 0)
		end
		if _exit then
			_iterator["return"](_iterator)
		end
	end
	return table.concat(seen, " ")
end)
show("one in it, too", function()
	local seen = {}
	do
		local _iterable = Closes.new("out", 3)
		local _iterator = _iterable["@@iterator"](_iterable)
		local _next = _iterator.next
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
				do
					local _iterable_1 = Closes.new(`in {n}`, 3)
					local _iterator_1 = _iterable_1["@@iterator"](_iterable_1)
					local _next_1 = _iterator_1.next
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
							pcall(_iterator_1["return"], _iterator_1)
						end
						error(_exit, 0)
					end
					if _exit then
						_iterator_1["return"](_iterator_1)
					end
				end
				if n == 2 then
					continue
				end
				table.insert(seen, `after {n}`)
			end
		end)
		if not _success then
			if _inside then
				pcall(_iterator["return"], _iterator)
			end
			error(_problem, 0)
		end
	end
	return table.concat(seen, " ")
end)
show("return through two", function()
	do
		local _iterable = Closes.new("out", 3)
		local _iterator = _iterable["@@iterator"](_iterable)
		local _next = _iterator.next
		local _inside = false
		local _success, _exit, _value = pcall(function()
			while true do
				_inside = false
				local _result = _next(_iterator)
				if _result.done then
					return nil
				end
				_inside = true
				local n = _result.value
				do
					local _iterable_1 = Closes.new("in", 3)
					local _iterator_1 = _iterable_1["@@iterator"](_iterable_1)
					local _next_1 = _iterator_1.next
					local _inside_1 = false
					local _success_1, _exit_1, _value_1 = pcall(function()
						while true do
							_inside_1 = false
							local _result_1 = _next_1(_iterator_1)
							if _result_1.done then
								return nil
							end
							_inside_1 = true
							local m = _result_1.value
							if n + m == 3 then
								return true, `{n}{m}`
							end
						end
					end)
					if not _success_1 then
						if _inside_1 then
							pcall(_iterator_1["return"], _iterator_1)
						end
						error(_exit_1, 0)
					end
					if _exit_1 then
						_iterator_1["return"](_iterator_1)
						return true, _value_1
					end
				end
			end
		end)
		if not _success then
			if _inside then
				pcall(_iterator["return"], _iterator)
			end
			error(_exit, 0)
		end
		if _exit then
			_iterator["return"](_iterator)
			return _value
		end
	end
	return "none"
end)
show("return from a list in it", function()
	do
		local _iterable = Closes.new("out", 3)
		local _iterator = _iterable["@@iterator"](_iterable)
		local _next = _iterator.next
		local _inside = false
		local _success, _exit, _value = pcall(function()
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
						return true, `{n}{m}`
					end
				end
			end
		end)
		if not _success then
			if _inside then
				pcall(_iterator["return"], _iterator)
			end
			error(_exit, 0)
		end
		if _exit then
			_iterator["return"](_iterator)
			return _value
		end
	end
	return "none"
end)
show("an error through two", function()
	return why(function()
		do
			local _iterable = Closes.new("out", 3)
			local _iterator = _iterable["@@iterator"](_iterable)
			local _next = _iterator.next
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
					do
						local _iterable_1 = Closes.new("in", 3)
						local _iterator_1 = _iterable_1["@@iterator"](_iterable_1)
						local _next_1 = _iterator_1.next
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
								pcall(_iterator_1["return"], _iterator_1)
							end
							error(_problem_1, 0)
						end
					end
				end
			end)
			if not _success then
				if _inside then
					pcall(_iterator["return"], _iterator)
				end
				error(_problem, 0)
			end
		end
	end)
end)
show("a switch in it", function()
	local seen = {}
	do
		local _iterable = Closes.new("a", 5)
		local _iterator = _iterable["@@iterator"](_iterable)
		local _next = _iterator.next
		local _inside = false
		local _success, _exit, _value = pcall(function()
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
					return true, `{table.concat(seen, " ")}, four`
				else
					table.insert(seen, "other")
				end
				table.insert(seen, "after")
			end
		end)
		if not _success then
			if _inside then
				pcall(_iterator["return"], _iterator)
			end
			error(_exit, 0)
		end
		if _exit then
			_iterator["return"](_iterator)
			return _value
		end
	end
	return "end"
end)
show("in a `try`", function()
	local seen = {}
	local run = function(how)
		for _, turn in { 1, 2 } do
			local _success, _left, _value = pcall(function()
				do
					local _iterable = Closes.new(how, 3)
					local _iterator = _iterable["@@iterator"](_iterable)
					local _next = _iterator.next
					local _inside = false
					local _success_1, _exit, _value_1 = pcall(function()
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
								return "return", `returned {n}`
							end
							if how == "throw" then
								error({
									why = "thrown",
								})
							end
						end
						return true
					end)
					if not _success_1 then
						if _inside then
							pcall(_iterator["return"], _iterator)
						end
						error(_exit, 0)
					end
					if _exit then
						_iterator["return"](_iterator)
						if _exit == "return" then
							return "return", _value_1
						end
					end
				end
				if turn == 1 then
					return "continue"
				end
				table.insert(seen, `{how} {turn}`)
			end)
			if not _success then
				_success, _left, _value = pcall(function(e)
					return "return", e.why
				end, _left)
			end
			table.insert(seen, "finally")
			if not _success then
				error(_left, 0)
			elseif _left == "return" then
				return _value
			elseif _left then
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
		do
			local _iterable = Closes.new(how, 3)
			local _iterator = _iterable["@@iterator"](_iterable)
			local _next = _iterator.next
			local _inside = false
			local _success, _exit, _value = pcall(function()
				while true do
					_inside = false
					local _result = _next(_iterator)
					if _result.done then
						return nil
					end
					_inside = true
					local n = _result.value
					local _success_1, _left, _value_1 = pcall(function()
						if how == "break" then
							return "break"
						end
						if how == "return" then
							return "return", `returned {n}`
						end
						if how == "continue" then
							return "continue"
						end
						error({
							why = `caught {n}`,
						})
					end)
					if not _success_1 then
						_success_1, _left, _value_1 = pcall(function(e)
							table.insert(seen, e.why)
						end, _left)
					end
					table.insert(seen, "finally")
					if not _success_1 then
						error(_left, 0)
					elseif _left == "return" then
						return "return", _value_1
					elseif _left == "break" then
						break
					elseif _left then
						continue
					end
					table.insert(seen, "after")
				end
				return true
			end)
			if not _success then
				if _inside then
					pcall(_iterator["return"], _iterator)
				end
				error(_exit, 0)
			end
			if _exit then
				_iterator["return"](_iterator)
				if _exit == "return" then
					return _value
				end
			end
		end
		return "end"
	end
	local _array = { run("break"), run("return"), run("continue"), run("throw") }
	local _length = #_array
	table.move(seen, 1, #seen, _length + 1, _array)
	return table.concat(_array, ",")
end)
show("two in one another, and a `return`", function()
	local run = function(at)
		do
			local _iterable = Closes.new("outer", 3)
			local _iterator = _iterable["@@iterator"](_iterable)
			local _next = _iterator.next
			local _inside = false
			local _success, _exit, _value = pcall(function()
				while true do
					_inside = false
					local _result = _next(_iterator)
					if _result.done then
						return nil
					end
					_inside = true
					local a = _result.value
					do
						local _iterable_1 = Closes.new(`inner {a}`, 3)
						local _iterator_1 = _iterable_1["@@iterator"](_iterable_1)
						local _next_1 = _iterator_1.next
						local _inside_1 = false
						local _success_1, _exit_1, _value_1 = pcall(function()
							while true do
								_inside_1 = false
								local _result_1 = _next_1(_iterator_1)
								if _result_1.done then
									return nil
								end
								_inside_1 = true
								local b = _result_1.value
								if b == 2 then
									break
								end
								if a == at then
									return "return", `{a} {b}`
								end
							end
							return true
						end)
						if not _success_1 then
							if _inside_1 then
								pcall(_iterator_1["return"], _iterator_1)
							end
							error(_exit_1, 0)
						end
						if _exit_1 then
							_iterator_1["return"](_iterator_1)
							if _exit_1 == "return" then
								return true, _value_1
							end
						end
					end
				end
			end)
			if not _success then
				if _inside then
					pcall(_iterator["return"], _iterator)
				end
				error(_exit, 0)
			end
			if _exit then
				_iterator["return"](_iterator)
				return _value
			end
		end
		return "end"
	end
	return table.concat({ run(1), run(2), run(9) }, ",")
end)
show("in a `try` in a loop", function()
	local run = function(how)
		do
			local _iterable = Closes.new(how, 2)
			local _iterator = _iterable["@@iterator"](_iterable)
			local _next = _iterator.next
			local _inside = false
			local _success, _exit, _value = pcall(function()
				while true do
					_inside = false
					local _result = _next(_iterator)
					if _result.done then
						return nil
					end
					_inside = true
					local a = _result.value
					local _success_1, _left, _value_1 = pcall(function()
						do
							local _iterable_1 = Closes.new(`{how} inner`, 2)
							local _iterator_1 = _iterable_1["@@iterator"](_iterable_1)
							local _next_1 = _iterator_1.next
							local _inside_1 = false
							local _success_2, _exit_1, _value_2 = pcall(function()
								while true do
									_inside_1 = false
									local _result_1 = _next_1(_iterator_1)
									if _result_1.done then
										return nil
									end
									_inside_1 = true
									local b = _result_1.value
									if how == "return" then
										return "return", `{a} {b}`
									end
									if how == "nothing" then
										return "return"
									end
									break
								end
								return true
							end)
							if not _success_2 then
								if _inside_1 then
									pcall(_iterator_1["return"], _iterator_1)
								end
								error(_exit_1, 0)
							end
							if _exit_1 then
								_iterator_1["return"](_iterator_1)
								if _exit_1 == "return" then
									return true, _value_2
								end
							end
						end
					end)
					table.insert(said, "finally")
					if not _success_1 then
						error(_left, 0)
					elseif _left then
						return true, _value_1
					end
				end
			end)
			if not _success then
				if _inside then
					pcall(_iterator["return"], _iterator)
				end
				error(_exit, 0)
			end
			if _exit then
				_iterator["return"](_iterator)
				return _value
			end
		end
		return "end"
	end
	local _exp = run("return")
	local _condition = run("nothing")
	if _condition == nil then
		_condition = "-"
	end
	return `{_exp},{_condition},{run("break")}`
end)
show("several values through a `try`", function()
	local run = function()
		local _success, _left, _value = pcall(function()
			do
				local _iterable = Closes.new("a", 4)
				local _iterator = _iterable["@@iterator"](_iterable)
				local _next = _iterator.next
				local _inside = false
				local _success_1, _exit, _value_1 = pcall(function()
					while true do
						_inside = false
						local _result = _next(_iterator)
						if _result.done then
							return nil
						end
						_inside = true
						local n = _result.value
						local _success_2, _left_1, _value_2 = pcall(function()
							return true, table.pack(n, nil, "last")
						end)
						table.insert(said, "inner finally")
						if not _success_2 then
							error(_left_1, 0)
						elseif _left_1 then
							return true, _value_2
						end
					end
				end)
				if not _success_1 then
					if _inside then
						pcall(_iterator["return"], _iterator)
					end
					error(_exit, 0)
				end
				if _exit then
					_iterator["return"](_iterator)
					return true, _value_1
				end
			end
		end)
		table.insert(said, "outer finally")
		if not _success then
			error(_left, 0)
		elseif _left then
			return unpack(_value, 1, _value.n)
		end
		return 0, nil, ""
	end
	local first, _, last = run()
	return `{first} {last}`
end)
show("asked whether it can be gone over", function()
	local count = Count.new(1)
	local either = count
	local other = {
		n = 1,
	}
	local _exp = { count["@@iterator"] ~= nil, count["@@iterator"] ~= nil, either["@@iterator"] ~= nil, other["@@iterator"] ~= nil }
	local _arg0 = function(v)
		return `{v}`
	end
	-- ▼ ReadonlyArray.map ▼
	local _newValue = table.create(#_exp)
	for _k, _v in _exp do
		_newValue[_k] = _arg0(_v, _k - 1, _exp)
	end
	-- ▲ ReadonlyArray.map ▲
	return table.concat(_newValue, ",")
end)
show("functions that keep the value", function()
	local kept = {}
	do
		local _iterable = Closes.new("a", 3)
		local _iterator = _iterable["@@iterator"](_iterable)
		local _next = _iterator.next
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
				pcall(_iterator["return"], _iterator)
			end
			error(_problem, 0)
		end
	end
	local last = 0
	local _iterable = Count.new(2)
	local _iterator = _iterable["@@iterator"](_iterable)
	local _next = _iterator.next
	while true do
		local _result = _next(_iterator)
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
	do
		local _iterable = from(5)
		local _iterator = _iterable["@@iterator"]()
		local _next = _iterator.next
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
				pcall(_iterator["return"])
			end
			error(_exit, 0)
		end
		if _exit then
			_iterator["return"]()
		end
	end
	local _array = {}
	local _length = #_array
	local _iterable = from(3)
	local _next = _iterable["@@iterator"]().next
	while true do
		local _result = _next()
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
		do
			local _own = from["@@iterator"]
			local _iterator = from
			if _own then
				_iterator = _own(from)
			end
			local _next = _iterator.next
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
			if _iterator["return"] == nil then
				_success = true
				_exit = _loop()
			else
				_success, _exit = pcall(_loop)
			end
			if not _success then
				if _inside then
					pcall(_iterator["return"], _iterator)
				end
				error(_exit, 0)
			end
			if _exit then
				local _close = _iterator["return"]
				if _close ~= nil then
					_close(_iterator)
				end
			end
		end
		return sum
	end
	return table.concat({ run(Closes.new("a", 4), 3), run(Count.new(4), 3), run(Closes.new("b", 2), 3) }, ",")
end)
show("behind a type without a `return`, returned from", function()
	local run = function(from, to)
		do
			local _own = from["@@iterator"]
			local _iterator = from
			if _own then
				_iterator = _own(from)
			end
			local _next = _iterator.next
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
						return true, n * 10
					end
				end
			end
			local _success, _exit, _value
			if _iterator["return"] == nil then
				_success = true
				_exit, _value = _loop()
			else
				_success, _exit, _value = pcall(_loop)
			end
			if not _success then
				if _inside then
					pcall(_iterator["return"], _iterator)
				end
				error(_exit, 0)
			end
			if _exit then
				local _close = _iterator["return"]
				if _close ~= nil then
					_close(_iterator)
				end
				return _value
			end
		end
		return 0
	end
	return table.concat({ run(Closes.new("a", 4), 3), run(Count.new(4), 3), run(Count.new(1), 3) }, ",")
end)
show("one that may have it", function()
	local run = function(from)
		do
			local _own = from["@@iterator"]
			local _iterator = from
			if _own then
				_iterator = _own(from)
			end
			local _next = _iterator.next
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
			if _iterator["return"] == nil then
				_success = true
				_exit = _loop()
			else
				_success, _exit = pcall(_loop)
			end
			if not _success then
				if _inside then
					pcall(_iterator["return"], _iterator)
				end
				error(_exit, 0)
			end
			if _exit then
				local _close = _iterator["return"]
				if _close ~= nil then
					_close(_iterator)
				end
			end
		end
	end
	run(Closes.new("a", 4))
	run(Count.new(4))
	return why(function()
		do
			local _iterable = Closes.new("b", 4)
			local _own = _iterable["@@iterator"]
			local _iterator = _iterable
			if _own then
				_iterator = _own(_iterable)
			end
			local _next = _iterator.next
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
			if _iterator["return"] == nil then
				_success = true
				_loop()
			else
				_success, _problem = pcall(_loop)
			end
			if not _success then
				if _inside then
					pcall(_iterator["return"], _iterator)
				end
				error(_problem, 0)
			end
		end
	end)
end)
show("a type parameter", function()
	local run = function(from)
		do
			local _iterator = from["@@iterator"](from)
			local _next = _iterator.next
			local _inside = false
			local _success, _exit, _value = pcall(function()
				while true do
					_inside = false
					local _result = _next(_iterator)
					if _result.done then
						return nil
					end
					_inside = true
					local n = _result.value
					if n == 2 then
						return true, n
					end
				end
			end)
			if not _success then
				if _inside then
					pcall(_iterator["return"], _iterator)
				end
				error(_exit, 0)
			end
			if _exit then
				_iterator["return"](_iterator)
				return _value
			end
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
	do
		local _iterable = Closes.new("top", 3)
		local _iterator = _iterable["@@iterator"](_iterable)
		local _next = _iterator.next
		local _inside = false
		local _success, _exit, _value = pcall(function()
			while true do
				_inside = false
				local _result = _next(_iterator)
				if _result.done then
					return nil
				end
				_inside = true
				local n = _result.value
				if n == 2 then
					return true, n
				end
			end
		end)
		if not _success then
			if _inside then
				pcall(_iterator["return"], _iterator)
			end
			error(_exit, 0)
		end
		if _exit then
			_iterator["return"](_iterator)
			return _value
		end
	end
	return 0
end)()
print("early", early)
do
	local _iterable = Closes.new("file", 3)
	local _iterator = _iterable["@@iterator"](_iterable)
	local _next = _iterator.next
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
			pcall(_iterator["return"], _iterator)
		end
		error(_exit, 0)
	end
	if _exit then
		_iterator["return"](_iterator)
	end
end
print(table.concat(said, " "))
-- The body waits, and goes on.
local waits = TS.async(function(from, how)
	local sum = 0
	do
		local _iterator = from["@@iterator"](from)
		local _next = _iterator.next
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
				TS.await(TS.Promise.resolve(n))
				if n == 3 and how == "break" then
					break
				end
				if n == 3 and how == "return" then
					return "return", `returned {sum}`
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
		local _success, _exit, _value
		if _iterator["return"] == nil then
			_success = true
			_exit, _value = _loop()
		else
			_success, _exit, _value = pcall(_loop)
		end
		if not _success then
			if _inside then
				pcall(_iterator["return"], _iterator)
			end
			error(_exit, 0)
		end
		if _exit then
			local _close = _iterator["return"]
			if _close ~= nil then
				_close(_iterator)
			end
			if _exit == "return" then
				return _value
			end
		end
	end
	return `ended {sum}`
end)
local waiting = TS.async(function()
	for _, how in { "break", "return", "throw", "end" } do
		for _1, from in { Closes.new(how, 4), Count.new(4) } do
			said = {}
			local got = ""
			local _success, _error = pcall(function()
				got = TS.await(waits(from, how))
			end)
			if not _success then
				local e = _error
				got = e.why
			end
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
do
	local _iterable = Itself.new()
	local _iterator = _iterable["@@iterator"](_iterable)
	local _next = _iterator.next
	local _isMethod = rawget(_iterator, "next") == nil or next(_iterator, next(_iterator)) ~= nil
	local _inside = false
	local _loop = function()
		while true do
			_inside = false
			local _result = if _isMethod then _next(_iterator) else _next()
			if _result.done then
				return nil
			end
			_inside = true
			local n = _result.value
			if n == 3 then
				break
			end
			print("itself", n)
		end
		return true
	end
	local _success, _exit
	if _iterator["return"] == nil then
		_success = true
		_exit = _loop()
	else
		_success, _exit = pcall(_loop)
	end
	if not _success then
		if _inside then
			pcall(_iterator["return"], _iterator)
		end
		error(_exit, 0)
	end
	if _exit then
		local _close = _iterator["return"]
		if _close ~= nil then
			_close(_iterator)
		end
	end
end
do
	local _iterable = Made.new()
	local _own = _iterable["@@iterator"]
	local _iterator = _iterable
	if _own then
		_iterator = _own(_iterable)
	end
	local _next = _iterator.next
	local _isMethod = rawget(_iterator, "next") == nil or next(_iterator, next(_iterator)) ~= nil
	local _inside = false
	local _loop = function()
		while true do
			_inside = false
			local _result = if _isMethod then _next(_iterator) else _next()
			if _result.done then
				return nil
			end
			_inside = true
			local n = _result.value
			print("made", n)
		end
	end
	local _success, _problem
	if _iterator["return"] == nil then
		_success = true
		_loop()
	else
		_success, _problem = pcall(_loop)
	end
	if not _success then
		if _inside then
			pcall(_iterator["return"], _iterator)
		end
		error(_problem, 0)
	end
end
do
	local _iterable = Yields.new()
	local _own = _iterable["@@iterator"]
	local _iterator = _iterable
	if _own then
		_iterator = _own(_iterable)
	end
	local _next = _iterator.next
	local _isMethod = rawget(_iterator, "next") == nil or next(_iterator, next(_iterator)) ~= nil
	local _inside = false
	local _loop = function()
		while true do
			_inside = false
			local _result = if _isMethod then _next(_iterator) else _next()
			if _result.done then
				return nil
			end
			_inside = true
			local n = _result.value
			print("yields", n)
		end
	end
	local _success, _problem
	if _iterator["return"] == nil then
		_success = true
		_loop()
	else
		_success, _problem = pcall(_loop)
	end
	if not _success then
		if _inside then
			pcall(_iterator["return"], _iterator)
		end
		error(_problem, 0)
	end
end
do
	local _iterable = Both.new()
	local _own = _iterable["@@iterator"]
	local _iterator = _iterable
	if _own then
		_iterator = _own(_iterable)
	end
	local _next = _iterator.next
	local _isMethod = rawget(_iterator, "next") == nil or next(_iterator, next(_iterator)) ~= nil
	local _inside = false
	local _loop = function()
		while true do
			_inside = false
			local _result = if _isMethod then _next(_iterator) else _next()
			if _result.done then
				return nil
			end
			_inside = true
			local n = _result.value
			print("both", n)
		end
	end
	local _success, _problem
	if _iterator["return"] == nil then
		_success = true
		_loop()
	else
		_success, _problem = pcall(_loop)
	end
	if not _success then
		if _inside then
			pcall(_iterator["return"], _iterator)
		end
		error(_problem, 0)
	end
end
local _array = {}
local _length = #_array
local _iterable = Itself.new()
local _iterator = _iterable["@@iterator"](_iterable)
local _next = _iterator.next
local _isMethod = rawget(_iterator, "next") == nil or next(_iterator, next(_iterator)) ~= nil
while true do
	local _result = if _isMethod then _next(_iterator) else _next()
	if _result.done then
		break
	end
	_length += 1
	_array[_length] = _result.value
end
local _iterable_1 = Made.new()
local _own = _iterable_1["@@iterator"]
local _iterator_1 = _iterable_1
if _own then
	_iterator_1 = _own(_iterable_1)
end
local _next_1 = _iterator_1.next
local _isMethod_1 = rawget(_iterator_1, "next") == nil or next(_iterator_1, next(_iterator_1)) ~= nil
while true do
	local _result = if _isMethod_1 then _next_1(_iterator_1) else _next_1()
	if _result.done then
		break
	end
	_length += 1
	_array[_length] = _result.value
end
local _iterable_2 = Yields.new()
local _own_1 = _iterable_2["@@iterator"]
local _iterator_2 = _iterable_2
if _own_1 then
	_iterator_2 = _own_1(_iterable_2)
end
local _next_2 = _iterator_2.next
local _isMethod_2 = rawget(_iterator_2, "next") == nil or next(_iterator_2, next(_iterator_2)) ~= nil
while true do
	local _result = if _isMethod_2 then _next_2(_iterator_2) else _next_2()
	if _result.done then
		break
	end
	_length += 1
	_array[_length] = _result.value
end
local _iterable_3 = Both.new()
local _own_2 = _iterable_3["@@iterator"]
local _iterator_3 = _iterable_3
if _own_2 then
	_iterator_3 = _own_2(_iterable_3)
end
local _next_3 = _iterator_3.next
local _isMethod_3 = rawget(_iterator_3, "next") == nil or next(_iterator_3, next(_iterator_3)) ~= nil
while true do
	local _result = if _isMethod_3 then _next_3(_iterator_3) else _next_3()
	if _result.done then
		break
	end
	_length += 1
	_array[_length] = _result.value
end
print(table.concat(_array, ","))
local _binding = Itself.new()
local _iterator_4 = _binding["@@iterator"](_binding)
local _next_4 = _iterator_4.next
local _isMethod_4 = rawget(_iterator_4, "next") == nil or next(_iterator_4, next(_iterator_4)) ~= nil
local _result = if _isMethod_4 then _next_4(_iterator_4) else _next_4()
local _done = _result.done
local one = if _done then nil else _result.value
local _value
if not _done then
	local _result_1 = if _isMethod_4 then _next_4(_iterator_4) else _next_4()
	_done = _result_1.done
	_value = if _done then nil else _result_1.value
end
local two = _value
if not _done then
	local _close = _iterator_4["return"]
	if _close ~= nil then
		_close(_iterator_4)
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
	do
		local _iterator_5 = o["@@iterator"](o)
		local _next_5 = _iterator_5.next
		local _inside = false
		local _loop = function()
			while true do
				_inside = false
				local _result_1 = _next_5()
				if _result_1.done then
					return nil
				end
				_inside = true
				local n = _result_1.value
				if n == stop then
					return true, `stopped at {n}`
				end
			end
		end
		local _success, _exit, _value_1
		if _iterator_5["return"] == nil then
			_success = true
			_exit, _value_1 = _loop()
		else
			_success, _exit, _value_1 = pcall(_loop)
		end
		if not _success then
			if _inside then
				pcall(_iterator_5["return"])
			end
			error(_exit, 0)
		end
		if _exit then
			local _close = _iterator_5["return"]
			if _close ~= nil then
				_close()
			end
			return _value_1
		end
	end
	return "went on"
end
print(either(Shutting.new(), 2), either(Counting.new(), 2), either(Shutting.new(), 5), either(Counting.new(), 5))
local function first(o)
	local _iterator_5 = o["@@iterator"](o)
	local _next_5 = _iterator_5.next
	local _result_1 = _next_5()
	local _done_1 = _result_1.done
	local n = if _done_1 then nil else _result_1.value
	if not _done_1 then
		local _close = _iterator_5["return"]
		if _close ~= nil then
			_close()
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
	do
		local _own_3 = o["@@iterator"]
		local _iterator_5 = o
		if _own_3 then
			_iterator_5 = _own_3(o)
		end
		local _next_5 = _iterator_5.next
		local _isMethod_5 = rawget(_iterator_5, "next") == nil or next(_iterator_5, next(_iterator_5)) ~= nil
		local _inside = false
		local _loop = function()
			while true do
				_inside = false
				local _result_1 = if _isMethod_5 then _next_5(_iterator_5) else _next_5()
				if _result_1.done then
					return nil
				end
				_inside = true
				local n = _result_1.value
				table.insert(out, n)
			end
		end
		local _success, _problem
		if _iterator_5["return"] == nil then
			_success = true
			_loop()
		else
			_success, _problem = pcall(_loop)
		end
		if not _success then
			if _inside then
				pcall(_iterator_5["return"], _iterator_5)
			end
			error(_problem, 0)
		end
	end
	return `{o.label} {table.concat(out, ",")}`
end
local _iterable_4 = Counting.new()
local _own_3 = _iterable_4["@@iterator"]
local _iterator_5 = _iterable_4
if _own_3 then
	_iterator_5 = _own_3(_iterable_4)
end
local generated = _iterator_5
generated.label = "generated"
print(labels(Marked.new()), labels(generated))
-- Nothing is read, and it is closed all the same.
local _binding_1 = Shutting.new()
local _iterator_6 = _binding_1["@@iterator"](_binding_1)
local _next_5 = _iterator_6.next
do
	_iterator_6["return"]()
end
local _binding_2 = Shutting.new()
local _iterator_7 = _binding_2["@@iterator"](_binding_2)
local _next_6 = _iterator_7.next
do
	_iterator_7["return"]()
end
local _binding_3 = Shutting.new()
local _iterator_8 = _binding_3["@@iterator"](_binding_3)
local _next_7 = _iterator_8.next
local _result_1 = _next_7()
local _done_1 = _result_1.done
if not _done_1 then
	_iterator_8["return"]()
end
-- What the library makes an iterator of, asked for it by hand.
local Hands
do
	Hands = setmetatable({}, {
		__tostring = function()
			return "Hands"
		end,
	})
	Hands.__index = Hands
	function Hands.new(...)
		local self = setmetatable({}, Hands)
		return self:constructor(...) or self
	end
	function Hands:constructor()
		self.items = { 3, 4 }
	end
	Hands["@@iterator"] = function(self)
		local _iterable_5 = self.items
		return TS.generator(function()
			for _, _v in _iterable_5 do
				coroutine.yield(_v)
			end
		end)
	end
end
local _array_1 = {}
local _length_1 = #_array_1
local _iterable_5 = Hands.new()
local _iterator_9 = _iterable_5["@@iterator"](_iterable_5)
local _next_8 = _iterator_9.next
local _isMethod_5 = rawget(_iterator_9, "next") == nil or next(_iterator_9, next(_iterator_9)) ~= nil
while true do
	local _result_2 = if _isMethod_5 then _next_8(_iterator_9) else _next_8()
	if _result_2.done then
		break
	end
	_length_1 += 1
	_array_1[_length_1] = _result_2.value
end
local _iterable_6 = Hands.new()
local _iterator_10 = _iterable_6["@@iterator"](_iterable_6)
local _next_9 = _iterator_10.next
local _isMethod_6 = rawget(_iterator_10, "next") == nil or next(_iterator_10, next(_iterator_10)) ~= nil
while true do
	local _result_2 = if _isMethod_6 then _next_9(_iterator_10) else _next_9()
	if _result_2.done then
		break
	end
	_length_1 += 1
	_array_1[_length_1] = _result_2.value
end
print(table.concat(_array_1, ","))
local Names
do
	Names = setmetatable({}, {
		__tostring = function()
			return "Names"
		end,
	})
	Names.__index = Names
	function Names.new(...)
		local self = setmetatable({}, Names)
		return self:constructor(...) or self
	end
	function Names:constructor(names)
		self.names = names
	end
	Names["@@iterator"] = function(self)
		local _iterable_7 = self.names
		return TS.generator(function()
			for _v in _iterable_7 do
				coroutine.yield(_v)
			end
		end)
	end
end
do
	local _iterable_7 = Names.new({
		ada = true,
	})
	local _iterator_11 = _iterable_7["@@iterator"](_iterable_7)
	local _next_10 = _iterator_11.next
	local _isMethod_7 = rawget(_iterator_11, "next") == nil or next(_iterator_11, next(_iterator_11)) ~= nil
	local _inside = false
	local _loop = function()
		while true do
			_inside = false
			local _result_2 = if _isMethod_7 then _next_10(_iterator_11) else _next_10()
			if _result_2.done then
				return nil
			end
			_inside = true
			local n = _result_2.value
			print(n)
		end
	end
	local _success, _problem
	if _iterator_11["return"] == nil then
		_success = true
		_loop()
	else
		_success, _problem = pcall(_loop)
	end
	if not _success then
		if _inside then
			pcall(_iterator_11["return"], _iterator_11)
		end
		error(_problem, 0)
	end
end
local _iterable_7 = {
	a = 1,
}
local pairs_of = TS.generator(function()
	for _k, _v in _iterable_7 do
		coroutine.yield({ _k, _v })
	end
end)
local _binding_4 = pairs_of.next().value
local key = _binding_4[1]
local held = _binding_4[2]
print(key, held, pairs_of.next().done)
local chars = ""
local _iterable_8 = "héy"
local letters = TS.generator(function()
	for _char in string.gmatch(_iterable_8, utf8.charpattern) do
		coroutine.yield(_char)
	end
end)
do
	local r = letters.next()
	local _shouldIncrement = false
	while true do
		if _shouldIncrement then
			r = letters.next()
		else
			_shouldIncrement = true
		end
		if not not r.done then
			break
		end
		chars ..= `{r.value}.`
	end
end
print(chars)
local made = (function()
	return TS.generator(function()
		coroutine.yield(1)
		coroutine.yield(2)
	end)
end)()
print(made == made, made.next().value)
local filled = { 1, 2 }
local _iterable_9 = filled
local before = TS.generator(function()
	for _, _v in _iterable_9 do
		coroutine.yield(_v)
	end
end)
filled = {}
print(before.next().value)
local walk = function(i)
	local _iterable_10 = i
	local _own_4 = _iterable_10["@@iterator"]
	local _iterator_11 = _iterable_10
	if _own_4 then
		_iterator_11 = _own_4(_iterable_10)
	end
	return _iterator_11.next().value
end
print((walk(made)), (walk(Marked.new())))
local none = nil
local _result_2 = none
if _result_2 ~= nil then
	local _iterable_10 = _result_2
	_result_2 = TS.generator(function()
		for _, _v in _iterable_10 do
			coroutine.yield(_v)
		end
	end)
end
print(_result_2 == nil)
-- A method of an object behind a type that has a function there.
local behind = {
	["@@iterator"] = function(self)
		local it = {
			at = 0,
			next = function(self)
				self.at += 1
				return if self.at > 2 then {
					done = true,
					value = nil,
				} else {
					done = false,
					value = self.at,
				}
			end,
		}
		return it
	end,
}
local _array_2 = {}
local _length_2 = #_array_2
local _own_4 = behind["@@iterator"]
local _iterator_11 = behind
if _own_4 then
	_iterator_11 = _own_4(behind)
end
local _next_10 = _iterator_11.next
local _isMethod_7 = rawget(_iterator_11, "next") == nil or next(_iterator_11, next(_iterator_11)) ~= nil
while true do
	local _result_3 = if _isMethod_7 then _next_10(_iterator_11) else _next_10()
	if _result_3.done then
		break
	end
	_length_2 += 1
	_array_2[_length_2] = _result_3.value
end
print(table.concat(_array_2, ","))
local Sent
do
	Sent = setmetatable({}, {
		__tostring = function()
			return "Sent"
		end,
	})
	Sent.__index = Sent
	function Sent.new(...)
		local self = setmetatable({}, Sent)
		return self:constructor(...) or self
	end
	function Sent:constructor()
	end
	Sent["@@iterator"] = function(self)
		return (function()
			return TS.generator(function()
				local got = coroutine.yield("first")
				coroutine.yield(`{got == nil}`)
			end)
		end)()
	end
end
local _array_3 = {}
local _length_3 = #_array_3
local _iterable_10 = Sent.new()
local _own_5 = _iterable_10["@@iterator"]
local _iterator_12 = _iterable_10
if _own_5 then
	_iterator_12 = _own_5(_iterable_10)
end
local _next_11 = _iterator_12.next
local _isMethod_8 = rawget(_iterator_12, "next") == nil or next(_iterator_12, next(_iterator_12)) ~= nil
while true do
	local _result_3 = if _isMethod_8 then _next_11(_iterator_12) else _next_11()
	if _result_3.done then
		break
	end
	_length_3 += 1
	_array_3[_length_3] = _result_3.value
end
print(table.concat(_array_3, ","))
-- `return` is asked for when it is called, and one of the two is a method.
local Late
do
	Late = setmetatable({}, {
		__tostring = function()
			return "Late"
		end,
	})
	Late.__index = Late
	function Late.new(...)
		local self = setmetatable({}, Late)
		return self:constructor(...) or self
	end
	function Late:constructor()
		self.at = 0
	end
	function Late:next()
		self.at += 1
		self["return"] = function()
			print("late", self.at)
			return {
				value = 0,
			}
		end
		return {
			value = self.at,
		}
	end
	Late["@@iterator"] = function(self)
		return self
	end
end
do
	local _iterable_11 = Late.new()
	local _iterator_13 = _iterable_11["@@iterator"](_iterable_11)
	local _next_12 = _iterator_13.next
	local _inside = false
	local _loop = function()
		while true do
			_inside = false
			local _result_3 = _next_12(_iterator_13)
			if _result_3.done then
				return nil
			end
			_inside = true
			local n = _result_3.value
			if n == 2 then
				break
			end
		end
		return true
	end
	local _success, _exit
	if _iterator_13["return"] == nil then
		_success = true
		_exit = _loop()
	else
		_success, _exit = pcall(_loop)
	end
	if not _success then
		if _inside then
			pcall(_iterator_13["return"])
		end
		error(_exit, 0)
	end
	if _exit then
		local _close = _iterator_13["return"]
		if _close ~= nil then
			_close()
		end
	end
end
local ByMethod
do
	ByMethod = setmetatable({}, {
		__tostring = function()
			return "ByMethod"
		end,
	})
	ByMethod.__index = ByMethod
	function ByMethod.new(...)
		local self = setmetatable({}, ByMethod)
		return self:constructor(...) or self
	end
	function ByMethod:constructor()
		self.n = 7
	end
	function ByMethod:next()
		return {
			value = 1,
		}
	end
	ByMethod["return"] = function(self)
		print("by method", self.n)
		return {
			value = 0,
		}
	end
	ByMethod["@@iterator"] = function(self)
		return self
	end
end
local ByField
do
	ByField = setmetatable({}, {
		__tostring = function()
			return "ByField"
		end,
	})
	ByField.__index = ByField
	function ByField.new(...)
		local self = setmetatable({}, ByField)
		return self:constructor(...) or self
	end
	function ByField:constructor()
		self["return"] = function()
			print("by field")
			return {
				value = 0,
			}
		end
	end
	function ByField:next()
		return {
			value = 1,
		}
	end
	ByField["@@iterator"] = function(self)
		return self
	end
end
for _, o in { ByMethod.new(), ByField.new() } do
	do
		local _iterator_13 = o["@@iterator"](o)
		local _next_12 = _iterator_13.next
		local _inside = false
		local _success, _exit = pcall(function()
			while true do
				_inside = false
				local _result_3 = _next_12(_iterator_13)
				if _result_3.done then
					return nil
				end
				_inside = true
				local _ = _result_3.value
				break
			end
			return true
		end)
		if not _success then
			if _inside then
				pcall(_iterator_13["return"], _iterator_13)
			end
			error(_exit, 0)
		end
		if _exit then
			_iterator_13["return"](_iterator_13)
		end
	end
end
-- The value is taken before the place is worked out.
local result = {
	value = 1,
}
local place = function()
	result.value = 2
	return result
end
local _iterable_11 = {
	["@@iterator"] = function(self)
		return self
	end,
	next = function(self)
		return result
	end,
}
local _iterator_13 = _iterable_11["@@iterator"](_iterable_11)
local _next_12 = _iterator_13.next
while true do
	local _result_3 = _next_12(_iterator_13)
	if _result_3.done then
		break
	end
	local _value_1 = _result_3.value
	place().value = _value_1
	break
end
print(result.value)
local function anything(x)
	return TS.generator(function()
		local _own_6 = x["@@iterator"]
		local _iterator_14 = x
		if _own_6 then
			_iterator_14 = _own_6(x)
		end
		local _next_13 = _iterator_14.next
		local _isMethod_9 = rawget(_iterator_14, "next") == nil or next(_iterator_14, next(_iterator_14)) ~= nil
		local _currentInput
		while true do
			local _result_3 = if _isMethod_9 then _next_13(_iterator_14, _currentInput) else _next_13(_currentInput)
			if _result_3.done then
				break
			end
			_currentInput = coroutine.yield(_result_3.value)
		end
	end)
end
local _array_4 = {}
local _length_4 = #_array_4
for _result_3 in (anything(Hands.new())).next do
	if _result_3.done then
		break
	end
	_length_4 += 1
	_array_4[_length_4] = _result_3.value
end
local _exp = table.concat(_array_4, ",")
local _array_5 = {}
local _length_5 = #_array_5
for _result_3 in (anything(Counting.new())).next do
	if _result_3.done then
		break
	end
	_length_5 += 1
	_array_5[_length_5] = _result_3.value
end
print(_exp, table.concat(_array_5, ","))
waiting()
return nil
