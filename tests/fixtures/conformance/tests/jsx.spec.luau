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
return function()
	it("should ignore a line containing only nonbreaking whitespace", function()
		-- prettier-ignore
		local element = createElement("text")
		expect(#element.children).to.equal(0)
	end)
	it("should ignore trailing blank lines in JSX text", function()
		-- prettier-ignore
		local element = createElement("text", nil, "value")
		expect(element.children[1]).to.equal("value")
		expect(#element.children).to.equal(1)
	end)
	it("should preserve namespaced attribute names", function()
		local element = createElement("text", {
			["custom:value"] = 42,
		})
		expect((element.props)["custom:value"]).to.equal(42)
	end)
	it("should preserve whitespace and literal backslashes in quoted JSX attributes", function()
		-- prettier-ignore
		local multiline = createElement("text", {
			label = "\x0aA\x0a  B\\n\"'\x0d\x0a",
		})
		local expression = createElement("text", {
			label = "A\nB&amp;",
		})
		expect((multiline.props).label).to.equal("\nA\n  B\\n\"'\r\n")
		expect((expression.props).label).to.equal("A\nB&amp;")
	end)
	it("should decode JSX text entities and preserve literal backslashes", function()
		local element = createElement("text", nil, "&<>\"'AB&unknown;\\path")
		expect(element.children[1]).to.equal("&<>\"'AB&unknown;\\path")
	end)
	it("should preserve control characters decoded from JSX entities", function()
		local element = createElement("text", nil, "\x001\x09\x0a\x0d\x7f\x1f")
		expect(element.children[1]).to.equal("\x001\t\n\r\x7f\x1f")
	end)
	it("should trim JSX lines while preserving spaces beside tags", function()
		-- prettier-ignore
		local element = createElement("text", nil, " first second third ")
		expect(element.children[1]).to.equal(" first second third ")
	end)
	it("should ignore empty JSX expressions and whitespace-only lines", function()
		local element = (createElement("text", nil, createElement("custom:text")))
		expect(#element.children).to.equal(1)
		expect((element.children[1]).tag).to.equal("custom:text")
	end)
end
