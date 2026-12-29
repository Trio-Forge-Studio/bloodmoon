-- Compiled with roblox-ts v3.0.0-dev-d850993
return function()
	it("should understand string templates", function()
		local value = "hello"
		expect(`"{value} world"`).to.equal('"hello world"')
		expect(`"{value}" world`).to.equal('"hello" world')
		expect(`{value} "world"`).to.equal('hello "world"')
		expect(`a{"b"}c{"d"}e`).to.equal("abcde")
		expect(`1 {`2 {`3 {4}`}`}`).to.equal("1 2 3 4")
		-- prettier-ignore
		expect(`{value} \{\}`).to.equal("hello {}")
		-- prettier-ignore
		expect(`{value} \{world\}`).to.equal("hello {world}")
		expect(`{value}\nworld`).to.equal("hello\nworld")
		expect(`{value}\
world`).to.equal("hello\nworld")
		expect(function()
			return `{value} {({})}`
		end).to.never:throw()
		expect(#`{value} {0} {1}`).to.equal(9)
		local tableStrLength = #tostring({})
		expect(#`{value} {({})}`).to.equal(6 + tableStrLength)
		expect(#`{value} {({})}`).to.equal(6 + tableStrLength)
		expect(#`{value} {({})}`).to.equal(6 + tableStrLength)
		expect(#`{value} {({})}`).to.equal(6 + tableStrLength)
		local function returnsTuple()
			return "Osyris", "rimuy", "Dionysusnu"
		end
		expect(#`{value} {({ returnsTuple() })}`).to.equal(6 + tableStrLength)
	end)
	it("should support tagged TemplateExpression", function()
		local OPERATIONS = {
			["*"] = function(a, b)
				return a * b
			end,
			["/"] = function(a, b)
				return a / b
			end,
			["+"] = function(a, b)
				return a + b
			end,
			["-"] = function(a, b)
				return a - b
			end,
		}
		local function trim(s)
			return (string.match(s, "^%s*(.-)%s*$"))
		end
		local function m(strings, ...)
			local operands = { ... }
			-- ▼ ReadonlyArray.map ▼
			local _newValue = table.create(#strings)
			for _k, _v in strings do
				_newValue[_k] = trim(_v, _k - 1, strings)
			end
			-- ▲ ReadonlyArray.map ▲
			local operators = _newValue
			local value = table.remove(operands, 1)
			table.remove(operators, 1)
			do
				local i = 0
				local _shouldIncrement = false
				while true do
					if _shouldIncrement then
						i += 1
					else
						_shouldIncrement = true
					end
					if not (i < #operands) then
						break
					end
					local operator = trim(operators[i + 1])
					if OPERATIONS[operator] ~= nil then
						local operation = OPERATIONS[operator]
						value = operation(value, operands[i + 1])
					end
				end
			end
			return value
		end
		local a = Vector3.new(1, 2, 3)
		local b = Vector3.new(4, 5, 6)
		local pos = m({ "", " * ", " - ", "" }, a, b, Vector3.new(1, 2, 3))
		expect(pos.X).to.equal(3)
		expect(pos.Y).to.equal(8)
		expect(pos.Z).to.equal(15)
	end)
	it("should support tagged NoSubstitutionTemplateLiteral", function()
		local function foo(strings)
			return "baz"
		end
		expect(foo({ "bar" })).to.equal("baz")
	end)
	it("should support functions which might return void", function()
		local function foo()
			if math.random() > 1 then
				-- impossible condition, math.random will always be 0-1
				-- but this generates an optional return type for TS
				return Instance.new("Model")
			end
		end
		tonumber((foo()))
		expect(`value = {foo()}`).to.equal("value = nil")
	end)
	it("should support defined expressions", function()
		local value = 123
		expect(`value = {value}`).to.equal("value = 123")
	end)
	it("should support unknown expressions", function()
		local value = 456
		expect(`value = {value}`).to.equal("value = 456")
	end)
	it("should not escape unicode sequences in template literals", function()
		expect(`\u{E001}`).to.equal("\u{E001}")
	end)
	it("should preserve decoded escapes in every template segment", function()
		local separator = "X"
		local slash = string.char(92)
		expect(`a\u{005c}b{separator}c\u{005c}d{separator}e\u{005c}f`).to.equal("a" .. slash .. "bXc" .. slash .. "dXe" .. slash .. "f")
		expect(`a\u{005c}b`).to.equal("a" .. slash .. "b")
	end)
	it("should preserve escaped backticks, braces, and literal escape text", function()
		local separator = "X"
		local tick = string.char(96)
		local slash = string.char(92)
		expect(`a\`{separator}b\`{separator}c\``).to.equal("a" .. tick .. "Xb" .. tick .. "Xc" .. tick)
		expect(`\`\{value\}\``).to.equal(tick .. "{value}" .. tick)
		expect(`\\u\{0041\}{separator}\\n`).to.equal(slash .. "u{0041}X" .. slash .. "n")
	end)
	it("should preserve control characters and line continuations in templates", function()
		local separator = "X"
		expect(`a\0{separator}\r\n{separator}\x01`).to.equal(string.char(97, 0, 88, 13, 10, 88, 1))
		-- prettier-ignore
		expect(`ab{separator}cd`).to.equal("abXcd")
	end)
	it("should translate TypeScript-only escapes in templates", function()
		local separator = "X"
		expect(`\u{1f600}{separator}\u{1f600}`).to.equal("😀X😀")
		expect(`\\uD83D\\uDE00{separator}`).to.equal(string.char(92) .. "uD83D" .. string.char(92) .. "uDE00X")
		-- prettier-ignore
		expect(`az/$\{\}{separator}`).to.equal("az/${}X")
	end)
end
