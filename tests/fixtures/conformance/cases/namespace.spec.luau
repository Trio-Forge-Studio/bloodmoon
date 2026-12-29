-- CASE 86
-- Compiled with roblox-ts v3.0.0-dev-d850993
local n1
local function readNamespace()
	return n1.a
end
n1 = {}
do
	local _container = n1
	local a = "a"
	_container.a = a
	local function read(value)
		return value
	end
	_container.read = read
	local Shape = {
		value = 42,
	}
	_container.Shape = Shape
	local Label = "label"
	_container.Label = Label
end
local dotted = {}
do
	local _container = dotted
	local inner = {}
	do
		local _container_1 = inner
		local value = 42
		_container_1.value = value
	end
	_container.inner = inner
end
local n2 = {}
do
	local _container = n2
	local n3 = {}
	do
		local _container_1 = n3
		local a = "a"
		_container_1.a = a
	end
	_container.n3 = n3
end
local foo = {}
do
	local _container = foo
	local foo = {}
	do
		local _container_1 = foo
		local foo = {}
		do
			local _container_2 = foo
			local bar = "bar"
			_container_2.bar = bar
		end
		_container_1.foo = foo
	end
	_container.foo = foo
end
local namespaceEffects = 0
local Empty = {}
do
	namespaceEffects += 1
end
local WithFunction = {}
do
	local _container = WithFunction
	local function value()
		return 42
	end
	_container.value = value
end
local Nested = {}
do
	local _container = Nested
	local Self = {}
	do
		local _container_1 = Self
		local function value()
			return Self
		end
		_container_1.value = value
	end
	_container.Self = Self
end
local EnumBeforeNamespace
do
	local _inverse = {}
	EnumBeforeNamespace = setmetatable({}, {
		__index = _inverse,
	})
	EnumBeforeNamespace.Value = 3
	_inverse[3] = "Value"
end
local NamespaceBeforeEnum
do
	local _inverse = {}
	NamespaceBeforeEnum = setmetatable({}, {
		__index = _inverse,
	})
	NamespaceBeforeEnum.Value = 4
	_inverse[4] = "Value"
end
local function test()
	do
		local shape = {
			value = EnumBeforeNamespace.Value,
		}
		local label = NamespaceBeforeEnum[NamespaceBeforeEnum.Value]
		expect(shape.value).to.equal(3)
		expect(EnumBeforeNamespace[3]).to.equal("Value")
		expect(label).to.equal("Value")
	end
end
return {
	test = test,
}
-- CASE 95
-- Compiled with roblox-ts v3.0.0-dev-d850993
local n1
local function readNamespace()
	return n1.a
end
n1 = {}
do
	local _container = n1
	local a = "a"
	_container.a = a
	local function read(value)
		return value
	end
	_container.read = read
	local Shape = {
		value = 42,
	}
	_container.Shape = Shape
	local Label = "label"
	_container.Label = Label
end
local dotted = {}
do
	local _container = dotted
	local inner = {}
	do
		local _container_1 = inner
		local value = 42
		_container_1.value = value
	end
	_container.inner = inner
end
local n2 = {}
do
	local _container = n2
	local n3 = {}
	do
		local _container_1 = n3
		local a = "a"
		_container_1.a = a
	end
	_container.n3 = n3
end
local foo = {}
do
	local _container = foo
	local foo = {}
	do
		local _container_1 = foo
		local foo = {}
		do
			local _container_2 = foo
			local bar = "bar"
			_container_2.bar = bar
		end
		_container_1.foo = foo
	end
	_container.foo = foo
end
local namespaceEffects = 0
local Empty = {}
do
	namespaceEffects += 1
end
local WithFunction = {}
do
	local _container = WithFunction
	local function value()
		return 42
	end
	_container.value = value
end
local Nested = {}
do
	local _container = Nested
	local Self = {}
	do
		local _container_1 = Self
		local function value()
			return Self
		end
		_container_1.value = value
	end
	_container.Self = Self
end
local EnumBeforeNamespace
do
	local _inverse = {}
	EnumBeforeNamespace = setmetatable({}, {
		__index = _inverse,
	})
	EnumBeforeNamespace.Value = 3
	_inverse[3] = "Value"
end
local NamespaceBeforeEnum
do
	local _inverse = {}
	NamespaceBeforeEnum = setmetatable({}, {
		__index = _inverse,
	})
	NamespaceBeforeEnum.Value = 4
	_inverse[4] = "Value"
end
local function test()
	do
		expect(namespaceEffects).to.equal(1)
		expect(WithFunction.value()).to.equal(42)
		expect(Nested.Self.value()).to.equal(Nested.Self)
	end
end
return {
	test = test,
}
-- CASE 101
-- Compiled with roblox-ts v3.0.0-dev-d850993
local n1
local function readNamespace()
	return n1.a
end
n1 = {}
do
	local _container = n1
	local a = "a"
	_container.a = a
	local function read(value)
		return value
	end
	_container.read = read
	local Shape = {
		value = 42,
	}
	_container.Shape = Shape
	local Label = "label"
	_container.Label = Label
end
local dotted = {}
do
	local _container = dotted
	local inner = {}
	do
		local _container_1 = inner
		local value = 42
		_container_1.value = value
	end
	_container.inner = inner
end
local n2 = {}
do
	local _container = n2
	local n3 = {}
	do
		local _container_1 = n3
		local a = "a"
		_container_1.a = a
	end
	_container.n3 = n3
end
local foo = {}
do
	local _container = foo
	local foo = {}
	do
		local _container_1 = foo
		local foo = {}
		do
			local _container_2 = foo
			local bar = "bar"
			_container_2.bar = bar
		end
		_container_1.foo = foo
	end
	_container.foo = foo
end
local namespaceEffects = 0
local Empty = {}
do
	namespaceEffects += 1
end
local WithFunction = {}
do
	local _container = WithFunction
	local function value()
		return 42
	end
	_container.value = value
end
local Nested = {}
do
	local _container = Nested
	local Self = {}
	do
		local _container_1 = Self
		local function value()
			return Self
		end
		_container_1.value = value
	end
	_container.Self = Self
end
local EnumBeforeNamespace
do
	local _inverse = {}
	EnumBeforeNamespace = setmetatable({}, {
		__index = _inverse,
	})
	EnumBeforeNamespace.Value = 3
	_inverse[3] = "Value"
end
local NamespaceBeforeEnum
do
	local _inverse = {}
	NamespaceBeforeEnum = setmetatable({}, {
		__index = _inverse,
	})
	NamespaceBeforeEnum.Value = 4
	_inverse[4] = "Value"
end
local function test()
	do
		local typed = {
			value = 42,
		}
		expect(typed.value).to.equal(42)
		expect(n1.absent ~= nil).to.equal(false)
		expect(n1.a).to.equal("a")
		expect(readNamespace()).to.equal("a")
		expect(n1.read("value")).to.equal("value")
		expect(n1.Shape.value).to.equal(42)
		expect(n1.Label).to.equal("label")
		expect(dotted.inner.value).to.equal(42)
	end
end
return {
	test = test,
}
-- CASE 114
-- Compiled with roblox-ts v3.0.0-dev-d850993
local n1
local function readNamespace()
	return n1.a
end
n1 = {}
do
	local _container = n1
	local a = "a"
	_container.a = a
	local function read(value)
		return value
	end
	_container.read = read
	local Shape = {
		value = 42,
	}
	_container.Shape = Shape
	local Label = "label"
	_container.Label = Label
end
local dotted = {}
do
	local _container = dotted
	local inner = {}
	do
		local _container_1 = inner
		local value = 42
		_container_1.value = value
	end
	_container.inner = inner
end
local n2 = {}
do
	local _container = n2
	local n3 = {}
	do
		local _container_1 = n3
		local a = "a"
		_container_1.a = a
	end
	_container.n3 = n3
end
local foo = {}
do
	local _container = foo
	local foo = {}
	do
		local _container_1 = foo
		local foo = {}
		do
			local _container_2 = foo
			local bar = "bar"
			_container_2.bar = bar
		end
		_container_1.foo = foo
	end
	_container.foo = foo
end
local namespaceEffects = 0
local Empty = {}
do
	namespaceEffects += 1
end
local WithFunction = {}
do
	local _container = WithFunction
	local function value()
		return 42
	end
	_container.value = value
end
local Nested = {}
do
	local _container = Nested
	local Self = {}
	do
		local _container_1 = Self
		local function value()
			return Self
		end
		_container_1.value = value
	end
	_container.Self = Self
end
local EnumBeforeNamespace
do
	local _inverse = {}
	EnumBeforeNamespace = setmetatable({}, {
		__index = _inverse,
	})
	EnumBeforeNamespace.Value = 3
	_inverse[3] = "Value"
end
local NamespaceBeforeEnum
do
	local _inverse = {}
	NamespaceBeforeEnum = setmetatable({}, {
		__index = _inverse,
	})
	NamespaceBeforeEnum.Value = 4
	_inverse[4] = "Value"
end
local function test()
	do
		expect(n2.n3.a).to.equal("a")
	end
end
return {
	test = test,
}
-- CASE 118
-- Compiled with roblox-ts v3.0.0-dev-d850993
local n1
local function readNamespace()
	return n1.a
end
n1 = {}
do
	local _container = n1
	local a = "a"
	_container.a = a
	local function read(value)
		return value
	end
	_container.read = read
	local Shape = {
		value = 42,
	}
	_container.Shape = Shape
	local Label = "label"
	_container.Label = Label
end
local dotted = {}
do
	local _container = dotted
	local inner = {}
	do
		local _container_1 = inner
		local value = 42
		_container_1.value = value
	end
	_container.inner = inner
end
local n2 = {}
do
	local _container = n2
	local n3 = {}
	do
		local _container_1 = n3
		local a = "a"
		_container_1.a = a
	end
	_container.n3 = n3
end
local foo = {}
do
	local _container = foo
	local foo = {}
	do
		local _container_1 = foo
		local foo = {}
		do
			local _container_2 = foo
			local bar = "bar"
			_container_2.bar = bar
		end
		_container_1.foo = foo
	end
	_container.foo = foo
end
local namespaceEffects = 0
local Empty = {}
do
	namespaceEffects += 1
end
local WithFunction = {}
do
	local _container = WithFunction
	local function value()
		return 42
	end
	_container.value = value
end
local Nested = {}
do
	local _container = Nested
	local Self = {}
	do
		local _container_1 = Self
		local function value()
			return Self
		end
		_container_1.value = value
	end
	_container.Self = Self
end
local EnumBeforeNamespace
do
	local _inverse = {}
	EnumBeforeNamespace = setmetatable({}, {
		__index = _inverse,
	})
	EnumBeforeNamespace.Value = 3
	_inverse[3] = "Value"
end
local NamespaceBeforeEnum
do
	local _inverse = {}
	NamespaceBeforeEnum = setmetatable({}, {
		__index = _inverse,
	})
	NamespaceBeforeEnum.Value = 4
	_inverse[4] = "Value"
end
local function test()
	do
		expect(foo.foo.foo.bar).to.equal("bar")
	end
end
return {
	test = test,
}
