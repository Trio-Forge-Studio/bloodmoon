-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
return function()
	local function pair()
		return 7, 8
	end
	it("should store one table in generic functions and callbacks", function()
		local function capture(value)
			return function()
				return value
			end
		end
		local function run(fn)
			local value = fn()
			return value
		end
		local function toRow()
			return { pair() }
		end
		local row = { pair() }
		expect(capture(row)() == row).to.equal(true)
		expect(capture({ pair() })()[2]).to.equal(8)
		expect(run(toRow)[2]).to.equal(8)
		local _exp = { 1 }
		-- ▼ ReadonlyArray.map ▼
		local _newValue = table.create(#_exp)
		for _k, _v in _exp do
			_newValue[_k] = toRow(_v, _k - 1, _exp)
		end
		-- ▲ ReadonlyArray.map ▲
		expect(_newValue[1][2]).to.equal(8)
		local _exp_1 = { 1 }
		local _arg0 = function()
			return { pair() }
		end
		-- ▼ ReadonlyArray.mapFiltered ▼
		local _newValue_1 = {}
		local _length = 0
		for _k, _v in _exp_1 do
			local _result = _arg0(_v, _k - 1, _exp_1)
			if _result ~= nil then
				_length += 1
				_newValue_1[_length] = _result
			end
		end
		-- ▲ ReadonlyArray.mapFiltered ▲
		expect(_newValue_1[1][2]).to.equal(8)
		local _exp_2 = { 1 }
		local _arg0_1 = function()
			return toRow()
		end
		-- ▼ ReadonlyArray.reduce ▼
		local _result = row
		for _i = 1, #_exp_2 do
			_result = _arg0_1(_result, _exp_2[_i], _i - 1, _exp_2)
		end
		-- ▲ ReadonlyArray.reduce ▲
		expect(_result[2]).to.equal(8)
	end)
	it("should preserve multiple returns from constructors", function()
		local C = {
			new = function(n)
				return n / 10, n
			end,
		}
		local function forward()
			return C.new(25)
		end
		local a, b = C.new(25)
		expect(a).to.equal(2.5)
		expect(b).to.equal(25)
		a, b = C.new(35)
		expect(a).to.equal(3.5)
		expect(b).to.equal(35)
		local stored = { C.new(45) }
		expect(stored[1]).to.equal(4.5)
		expect(stored[2]).to.equal(45)
		expect((select(2, C.new(55)))).to.equal(55)
		expect(select("#", C.new(65))).to.equal(2)
		expect(select("#", forward())).to.equal(2)
	end)
	it("should allow an optional generic constructor specialized with a stored tuple", function()
		local Box
		do
			Box = setmetatable({}, {
				__tostring = function()
					return "Box"
				end,
			})
			Box.__index = Box
			function Box.new(...)
				local self = setmetatable({}, Box)
				return self:constructor(...) or self
			end
			function Box:constructor(value)
				self.value = value
			end
			function Box:read()
				return self.value
			end
		end
		local function load()
			return Box
		end
		local C = load()
		assert(C)
		expect(C.new({ pair() }):read()[2]).to.equal(8)
	end)
	it("should preserve generic lookups stored as data", function()
		local function box(value, key)
			return {
				item = value[key],
			}
		end
		local stored = { pair() }
		local result = box({
			first = stored,
		}, "first")
		expect(result.item == stored).to.equal(true)
		expect(result.item[2]).to.equal(8)
	end)
	it("should initialize maps from literal and computed pairs", function()
		local _map = {}
		for _, _v in { { pair() }, { 9, 10 } } do
			_map[_v[1]] = _v[2]
		end
		local values = _map
		-- prettier-ignore
		local _map_1 = {}
		for _, _v in { { pair() } } do
			_map_1[_v[1]] = _v[2]
		end
		local computed = _map_1
		expect(values[7]).to.equal(8)
		expect(values[9]).to.equal(10)
		expect(computed[7]).to.equal(8)
	end)
	it("should preserve a concrete callback signature and bounded forwarding", function()
		local function forward(fn)
			return fn()
		end
		local function call(fn)
			return (select(2, fn()))
		end
		local function read(_value)
			if _value == false then
				error("bad")
			end
			return pair()
		end
		local fn = pair
		local checked = pair
		local api = {
			read = pair,
		}
		expect((select(2, checked()))).to.equal(8)
		expect((select(2, api.read()))).to.equal(8)
		local callbacks = { pair, function()
			return { pair() }
		end }
		expect((select(2, callbacks[1]()))).to.equal(8)
		expect(callbacks[2]()[2]).to.equal(8)
		expect(call(fn)).to.equal(8)
		expect((select(2, forward(fn)))).to.equal(8)
		expect((select(2, coroutine.wrap(pair)()))).to.equal(8)
		expect((select(2, read(1)))).to.equal(8)
		expect((select(2, read("a")))).to.equal(8)
		local ok, a, b = pcall(fn)
		expect(ok).to.equal(true)
		expect(a).to.equal(7)
		expect(b).to.equal(8)
	end)
	it("should preserve the return count of a named LuaTuple union through generic calls", function()
		local function read()
			return 7, 8
		end
		local function empty()
			return 
		end
		local function forward(fn)
			return fn()
		end
		local function invoke(fn)
			return fn()
		end
		local function defer(fn)
			return function()
				return fn(1)
			end
		end
		expect(select("#", pcall(read))).to.equal(3)
		expect(select("#", xpcall(read, function()
			return "error"
		end))).to.equal(3)
		expect(select("#", forward(read))).to.equal(2)
		expect(select("#", invoke(read))).to.equal(2)
		expect(select("#", defer(empty)())).to.equal(0)
	end)
	it("should distinguish forwarding a callback from returning a stored row in a spread", function()
		local function read()
			return pair()
		end
		local function forward(fn)
			return function()
				return fn()
			end
		end
		local function store(fn)
			local row = { fn() }
			return function()
				return row
			end
		end
		expect(select("#", ({ forward(read) })[1]())).to.equal(2)
		expect(#({ store(read) })[1]()).to.equal(2)
	end)
	it("should allow a tuple callback with an unrelated receiver and constraint", function()
		local function read()
			return pair()
		end
		local function count(self, fn, options)
			local values = { fn() }
			return self.base + options.extra + #values
		end
		local counter = {
			base = 3,
			count = count,
		}
		expect(counter:count(read, {
			extra = 1,
		})).to.equal(6)
	end)
	it("should honor concrete return types in inherited, indexed and conditional signatures", function()
		local api = {
			read = pair,
		}
		local read = api.read
		if read == nil then
			read = pair
		end
		expect((select(2, read()))).to.equal(8)
		local _result = api.read
		if _result ~= nil then
			_result = (select(2, _result()))
		end
		expect(_result).to.equal(8)
		local readers = {
			first = pair,
		}
		local function invoke(key)
			return (select(2, readers[key]()))
		end
		expect(invoke("first")).to.equal(8)
		local fn = pair
		expect((select(2, fn()))).to.equal(8)
	end)
	it("should preserve a union of zero or two returns", function()
		local function maybe(ok)
			if ok then
				return pair()
			end
			return 
		end
		expect(select("#", maybe(false))).to.equal(0)
		expect(select("#", maybe(true))).to.equal(2)
		expect((select(2, maybe(true)))).to.equal(8)
	end)
	it("should iterate named and bounded multiple-return types", function()
		local function first(iterator)
			local _iterator = iterator
			while true do
				local item = { _iterator() }
				if item[1] == nil then
					break
				end
				return item[2]
			end
		end
		expect(first(string.gmatch("ab", "(.)(.)"))).to.equal("b")
		local iterator = pair
		for _element, _element_1 in iterator do
			local item = { _element, _element_1 }
			expect(item[2]).to.equal(8)
			break
		end
	end)
	it("should match callback types by property across different aliases", function()
		local function make(key)
			return {
				read = pair,
				key = key,
			}
		end
		local fn = make
		expect((select(2, fn(1).read()))).to.equal(8)
	end)
	it("should respect the return convention through super and template tags", function()
		local Base
		do
			Base = setmetatable({}, {
				__tostring = function()
					return "Base"
				end,
			})
			Base.__index = Base
			function Base.new(...)
				local self = setmetatable({}, Base)
				return self:constructor(...) or self
			end
			function Base:constructor()
			end
			function Base:read()
				return pair()
			end
		end
		local Derived
		do
			local super = Base
			Derived = setmetatable({}, {
				__tostring = function()
					return "Derived"
				end,
				__index = super,
			})
			Derived.__index = Derived
			function Derived.new(...)
				local self = setmetatable({}, Derived)
				return self:constructor(...) or self
			end
			function Derived:constructor(...)
				super.constructor(self, ...)
			end
			function Derived:first()
				return (super.read(self))
			end
			function Derived:second()
				return (select(2, super.read(self)))
			end
		end
		local function tag(_parts, value)
			if value == nil then
				value = 7
			end
			return value, value + 1
		end
		local instance = Derived.new()
		expect(instance:first()).to.equal(7)
		expect(instance:second()).to.equal(8)
		expect((select(2, tag({ "hello" })))).to.equal(8)
		local a, b = tag({ "value ", "" }, 9)
		expect(a).to.equal(9)
		expect(b).to.equal(10)
	end)
	it("should keep the index inside an optional call's guard", function()
		local index = 1
		local function read(fn)
			local _result = fn
			if _result ~= nil then
				local _exp = { _result() }
				local _original = index
				index += 1
				_result = _exp[_original + 1]
			end
			return _result
		end
		expect(read()).to.equal(nil)
		expect(index).to.equal(1)
		expect(read(pair)).to.equal(8)
		expect(index).to.equal(2)
	end)
	it("should use table semantics for computed indices and evaluate deleted calls", function()
		local function read(index)
			return ({ pair() })[index + 1]
		end
		expect(read((table.find({ 1 }, 2) or 0) - 1)).to.equal(nil)
		expect(read(-2)).to.equal(nil)
		expect(read(0.5)).to.equal(nil)
		expect(read(0 / 0)).to.equal(nil)
		expect(read(1)).to.equal(8)
		local calls = 0
		local function values()
			calls += 1
			return 7, 8
		end
		({ values() })[2] = nil
		expect(calls).to.equal(1)
	end)
	it("should return the original right hand side from a destructuring assignment", function()
		local a
		local b
		local _binding = { pair() }
		a = _binding[1]
		b = _binding[2]
		local row = _binding
		expect(row[1]).to.equal(7)
		expect(a).to.equal(7)
		expect(b).to.equal(8)
		local success
		local reason
		local _binding_1 = { pcall(function() end) }
		success = _binding_1[1]
		reason = _binding_1[2]
		local result = _binding_1
		expect(result[1]).to.equal(true)
		expect(success).to.equal(true)
		expect(reason).to.equal(nil)
	end)
	it("should preserve return counts, including through try and finally", function()
		local function none()
		end
		local function values()
			return 7, (none())
		end
		local function relay()
			local _success, _left, _value = xpcall(function()
				return true, table.pack(values())
			end, TS.keep)
			local _thrown = not _success and TS.kept(_left)
			expect(true).to.equal(true)
			if not _success then
				error(TS.rethrown(_left, _thrown), 0)
			elseif _left then
				return unpack(_value, 1, _value.n)
			end
		end
		expect(select("#", values())).to.equal(2)
		expect(select("#", relay())).to.equal(2)
		local function stop()
			local _success, _left = xpcall(function()
				return true
			end, TS.keep)
			local _thrown = not _success and TS.kept(_left)
			expect(true).to.equal(true)
			if not _success then
				error(TS.rethrown(_left, _thrown), 0)
			elseif _left then
				return nil
			end
		end
		expect(select("#", pcall(stop))).to.equal(2)
		local count = { utf8.len("abc") }
		expect(select("#", unpack(count))).to.equal(1)
		if count[1] ~= false then
			expect(select("#", unpack(count))).to.equal(1)
		end
	end)
	it("should supply one nil when removing a missing pair", function()
		local rows = {}
		local function show(fn)
			return fn((table.remove(rows, 1)))
		end
		expect(show(tostring)).to.equal("nil")
	end)
end
