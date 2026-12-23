-- Compiled with roblox-ts v3.0.0-dev-d850993
return function()
	it("should support logical null coalescing assignment statement", function()
		local x
		if x == nil then
			x = true
		end
		expect(x).to.equal(true)
	end)
	it("should support logical or assignment statement", function()
		local x = false
		if not x then
			x = true
		end
		expect(x).to.equal(true)
	end)
	it("should support logical and assignment statement", function()
		local x = true
		if x then
			x = false
		end
		expect(x).to.equal(false)
	end)
	it("should support logical null coalescing assignment expression", function()
		local x
		if x == nil then
			x = true
		end
		expect(x).to.equal(true)
		expect(x).to.equal(true)
	end)
	it("should support logical or assignment expression", function()
		local x = false
		if not x then
			x = true
		end
		expect(x).to.equal(true)
		expect(x).to.equal(true)
	end)
	it("should support logical and assignment expression", function()
		local x = true
		if x then
			x = false
		end
		expect(x).to.equal(false)
		expect(x).to.equal(false)
	end)
	it("should keep the original logical assignment receiver when the RHS rebinds it", function()
		local first = { 0 }
		local second = { 2 }
		local ref = first
		local i = 0
		local function rhs()
			ref = second
			return 5
		end
		local _original = i
		i += 1
		local _index = _original + 1
		local _exp = ref
		local _value = _exp[_index]
		if not (_value ~= 0 and _value == _value and _value) then
			_exp[_index] = rhs()
		end
		expect(first[1]).to.equal(5)
		expect(second[1]).to.equal(2)
		expect(i).to.equal(1)
		expect(ref).to.equal(second)
		ref = first
		local _exp_1 = ref
		local _value_1 = _exp_1[1]
		if _value_1 ~= 0 and _value_1 == _value_1 and _value_1 then
			_value_1 = rhs() + 1
			_exp_1[1] = _value_1
		end
		expect(_value_1).to.equal(6)
		expect(first[1]).to.equal(6)
		expect(second[1]).to.equal(2)
	end)
	it("should keep the original receiver when a callback rebinds a for initializer variable", function()
		local first = { 0 }
		local second = { 2 }
		do
			local _refCopy = first
			local rhs = function()
				_refCopy = second
				return 5
			end
			local _exp = _refCopy
			local _value = _exp[1]
			if not (_value ~= 0 and _value == _value and _value) then
				_value = rhs()
				_exp[1] = _value
			end
			local result = _value
			local _ref = _refCopy
			while true do
				local ref = _ref
				expect(result).to.equal(5)
				expect(ref).to.equal(second)
				break
			end
		end
		expect(first[1]).to.equal(5)
		expect(second[1]).to.equal(2)
	end)
	it("should keep the original key when a for initializer reassigns it", function()
		local target = {
			second = 2,
		}
		do
			local _keyCopy = "first"
			local _value = target[_keyCopy]
			if _value == nil then
				_value = 1
				target[_keyCopy] = _value
			end
			local initial = _value
			local _index = _keyCopy
			local _value_1 = target[_index]
			if _value_1 ~= 0 and _value_1 == _value_1 and _value_1 then
				_keyCopy = "second"
				_value_1 = 5
				target[_index] = _value_1
			end
			local result = _value_1
			local _key = _keyCopy
			while true do
				local key = _key
				expect(initial).to.equal(1)
				expect(result).to.equal(5)
				expect(key).to.equal("second")
				break
			end
		end
		expect(target.first).to.equal(5)
		expect(target.second).to.equal(2)
	end)
	it("should keep the receiver and key across coalescing assignment prerequisites", function()
		local first = {}
		local second = {
			other = 2,
		}
		local ref = first
		local key = "value"
		local _exp = ref
		local _index = key
		local _value = _exp[_index]
		if _value == nil then
			ref = second
			key = "other"
			local _ = ref
			local _1 = key
			_value = 5
			_exp[_index] = _value
		end
		local result = _value
		expect(result).to.equal(5)
		expect(first.value).to.equal(5)
		expect(second.other).to.equal(2)
		expect(key).to.equal("other")
	end)
	it("should preserve the target across __index and return the value passed to __newindex", function()
		local first = {}
		local second = {
			value = 2,
		}
		local ref = first
		local written = 0
		setmetatable(first, {
			__index = function()
				ref = second
				return nil
			end,
			__newindex = function(_target, _key, value)
				written = value
			end,
		})
		local _exp = ref
		local _value = _exp.value
		if _value == nil then
			_value = 5
			_exp.value = _value
		end
		expect(_value).to.equal(5)
		expect(written).to.equal(5)
		expect(second.value).to.equal(2)
	end)
	it("should read once and skip RHS work and writes on short circuit", function()
		local trace = ""
		local target = setmetatable({}, {
			__index = function(_target, key)
				trace ..= "r"
				return if key == "zero" then 0 else 1
			end,
			__newindex = function()
				trace ..= "w"
			end,
		})
		local function receiver()
			trace ..= "b"
			return target
		end
		local function key()
			trace ..= "k"
			return "value"
		end
		local calls = 0
		local _exp = receiver()
		local _index = key()
		local _value = _exp[_index]
		if not (_value ~= 0 and _value == _value and _value) then
			calls += 1
			_value = calls
			_exp[_index] = _value
		end
		expect(_value).to.equal(1)
		local _value_1 = target.zero
		if _value_1 == nil then
			calls += 1
			_value_1 = calls
			target.zero = _value_1
		end
		expect(_value_1).to.equal(0)
		local _value_2 = target.zero
		if _value_2 ~= 0 and _value_2 == _value_2 and _value_2 then
			calls += 1
			target.zero = calls
		end
		expect(calls).to.equal(0)
		expect(trace).to.equal("bkrrr")
	end)
	it("keeps the outer receiver and key when an inner logical assignment rebinds them", function()
		local first = {}
		local second = {}
		local ref = first
		local key = "a"
		local inner = {
			value = false,
		}
		local _exp = ref
		local _index = key
		if not _exp[_index] then
			local _value = inner.value
			if not _value then
				ref = second
				key = "b"
				local _ = ref
				local _1 = key
				_value = true
				inner.value = _value
			end
			_exp[_index] = _value
		end
		expect(first.a).to.equal(true)
		expect(inner.value).to.equal(true)
		expect(second.b).to.equal(nil)
	end)
end
