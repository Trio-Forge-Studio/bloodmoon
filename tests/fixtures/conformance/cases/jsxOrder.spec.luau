-- CASE 22
-- Compiled with roblox-ts v3.0.0-dev-d850993
-- @jsx createElement
local function createElement(tag, props, child)
	return {
		tag = tag,
		props = props,
		child = child,
	}
end
local function test()
	do
		local scores = { 1, 3 }
		local n = 1
		local _exp = {
			value = (table.find(scores, n) or 0) - 1,
		}
		local _original = n
		n += 1
		local element = createElement("box", _exp, _original)
		expect(element.props.value).to.equal(0)
		expect(element.child).to.equal(1)
		expect(n).to.equal(2)
	end
end
return {
	test = test,
}
-- CASE 32
-- Compiled with roblox-ts v3.0.0-dev-d850993
-- @jsx createElement
local function createElement(tag, props, child)
	return {
		tag = tag,
		props = props,
		child = child,
	}
end
local function test()
	do
		local n = 1
		local function step()
			local _original = n
			n += 1
			return _original
		end
		local _exp = {
			value = step(),
		}
		local _exp_1 = n
		local element = createElement("box", _exp, bit32.bor(_exp_1, step()))
		expect(element.props.value).to.equal(1)
		expect(element.child).to.equal(2)
		expect(n).to.equal(3)
	end
end
return {
	test = test,
}
-- CASE 45
-- Compiled with roblox-ts v3.0.0-dev-d850993
-- @jsx createElement
local function createElement(tag, props, child)
	return {
		tag = tag,
		props = props,
		child = child,
	}
end
local function test()
	do
		local n = 1
		local _attributes = {
			value = n,
		}
		local _object = {}
		local _left = "boost"
		local _original = n
		n += 1
		_object[_left] = _original
		for _k, _v in _object do
			_attributes[_k] = _v
		end
		local element = createElement("box", _attributes)
		expect(element.props.value).to.equal(1)
		expect(element.props.boost).to.equal(1)
		expect(n).to.equal(2)
	end
end
return {
	test = test,
}
-- CASE 54
-- Compiled with roblox-ts v3.0.0-dev-d850993
-- @jsx createElement
local function createElement(tag, props, child)
	return {
		tag = tag,
		props = props,
		child = child,
	}
end
local function test()
	do
		local Options
		do
			Options = setmetatable({}, {
				__tostring = function()
					return "Options"
				end,
			})
			Options.__index = Options
			function Options.new(...)
				local self = setmetatable({}, Options)
				return self:constructor(...) or self
			end
			function Options:constructor()
				self.value = 5
			end
		end
		local props = Options.new()
		local calls = 0
		local function getProps()
			calls += 1
			return props
		end
		local element = createElement("box", setmetatable(table.clone(getProps()), nil))
		expect(calls).to.equal(1)
		expect(element.props.value).to.equal(5)
		expect(element.props == props).to.equal(false)
		expect(getmetatable(element.props)).to.equal(nil)
	end
end
return {
	test = test,
}
-- CASE 73
-- Compiled with roblox-ts v3.0.0-dev-d850993
-- @jsx createElement
local function createElement(tag, props, child)
	return {
		tag = tag,
		props = props,
		child = child,
	}
end
local function test()
	do
		local First = function(props)
			return createElement("box", {
				value = props.value,
			})
		end
		local Second = function(props)
			return createElement("box", {
				value = props.value + 1,
			})
		end
		local Active = First
		local panels = {
			Active = Active,
		}
		local n = 1
		local function change()
			Active = Second
			panels.Active = Second
			return n
		end
		local _exp = Active
		local _attributes = {
			value = change(),
		}
		local _original = n
		n += 1
		_attributes.boost = _original
		local element = createElement(_exp, _attributes)
		expect(element.tag).to.equal(First)
		expect(Active).to.equal(Second)
		panels.Active = First
		local _exp_1 = panels.Active
		local _exp_2 = {
			value = change(),
		}
		local _original_1 = n
		n += 1
		local nested = createElement(_exp_1, _exp_2, _original_1)
		expect(nested.tag).to.equal(First)
		expect(panels.Active).to.equal(Second)
	end
end
return {
	test = test,
}
