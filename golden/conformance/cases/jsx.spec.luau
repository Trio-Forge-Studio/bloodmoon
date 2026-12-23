-- CASE 25
-- Compiled with roblox-ts v3.0.0-dev-d850993
-- @jsx createElement
local function createElement(tag, props, ...)
	local children = { ... }
	return {
		tag = tag,
		props = props,
		children = children,
	}
end
local function test()
	do
		-- prettier-ignore
		local element = createElement("text")
		expect(#element.children).to.equal(0)
	end
end
return {
	test = test,
}
-- CASE 32
-- Compiled with roblox-ts v3.0.0-dev-d850993
-- @jsx createElement
local function createElement(tag, props, ...)
	local children = { ... }
	return {
		tag = tag,
		props = props,
		children = children,
	}
end
local function test()
	do
		-- prettier-ignore
		local element = createElement("text", nil, "value")
		expect(element.children[1]).to.equal("value")
		expect(#element.children).to.equal(1)
	end
end
return {
	test = test,
}
-- CASE 41
-- Compiled with roblox-ts v3.0.0-dev-d850993
-- @jsx createElement
local function createElement(tag, props, ...)
	local children = { ... }
	return {
		tag = tag,
		props = props,
		children = children,
	}
end
local function test()
	do
		local element = createElement("text", {
			["custom:value"] = 42,
		})
		expect((element.props)["custom:value"]).to.equal(42)
	end
end
return {
	test = test,
}
-- CASE 47
-- Compiled with roblox-ts v3.0.0-dev-d850993
-- @jsx createElement
local function createElement(tag, props, ...)
	local children = { ... }
	return {
		tag = tag,
		props = props,
		children = children,
	}
end
local function test()
	do
		-- prettier-ignore
		local multiline = createElement("text", {
			label = "\x0aA\x0a  B\\n\"'\x0d\x0a",
		})
		local expression = createElement("text", {
			label = "A\nB&amp;",
		})
		expect((multiline.props).label).to.equal("\nA\n  B\\n\"'\r\n")
		expect((expression.props).label).to.equal("A\nB&amp;")
	end
end
return {
	test = test,
}
-- CASE 58
-- Compiled with roblox-ts v3.0.0-dev-d850993
-- @jsx createElement
local function createElement(tag, props, ...)
	local children = { ... }
	return {
		tag = tag,
		props = props,
		children = children,
	}
end
local function test()
	do
		local element = createElement("text", nil, "&<>\"'AB&unknown;\\path")
		expect(element.children[1]).to.equal("&<>\"'AB&unknown;\\path")
	end
end
return {
	test = test,
}
-- CASE 64
-- Compiled with roblox-ts v3.0.0-dev-d850993
-- @jsx createElement
local function createElement(tag, props, ...)
	local children = { ... }
	return {
		tag = tag,
		props = props,
		children = children,
	}
end
local function test()
	do
		local element = createElement("text", nil, "\x001\x09\x0a\x0d\x7f\x1f")
		expect(element.children[1]).to.equal("\x001\t\n\r\x7f\x1f")
	end
end
return {
	test = test,
}
-- CASE 70
-- Compiled with roblox-ts v3.0.0-dev-d850993
-- @jsx createElement
local function createElement(tag, props, ...)
	local children = { ... }
	return {
		tag = tag,
		props = props,
		children = children,
	}
end
local function test()
	do
		-- prettier-ignore
		local element = createElement("text", nil, " first second third ")
		expect(element.children[1]).to.equal(" first second third ")
	end
end
return {
	test = test,
}
-- CASE 80
-- Compiled with roblox-ts v3.0.0-dev-d850993
-- @jsx createElement
local function createElement(tag, props, ...)
	local children = { ... }
	return {
		tag = tag,
		props = props,
		children = children,
	}
end
local function test()
	do
		local element = (createElement("text", nil, createElement("custom:text")))
		expect(#element.children).to.equal(1)
		expect((element.children[1]).tag).to.equal("custom:text")
	end
end
return {
	test = test,
}
