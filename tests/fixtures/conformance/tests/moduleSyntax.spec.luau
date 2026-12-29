-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
TS.import(script, game:GetService("ServerScriptService"), "tests", "moduleSyntax", "sideEffect")
local effects = TS.import(script, game:GetService("ServerScriptService"), "tests", "moduleSyntax", "effects").effects
local anonymous = TS.import(script, game:GetService("ServerScriptService"), "tests", "moduleSyntax", "defaultAnonymous").default
local DefaultClass = TS.import(script, game:GetService("ServerScriptService"), "tests", "moduleSyntax", "defaultClass").default
local named = TS.import(script, game:GetService("ServerScriptService"), "tests", "moduleSyntax", "defaultNamed").default
local directReExport = TS.import(script, game:GetService("ServerScriptService"), "tests", "moduleSyntax", "quotedDirectReExport")
local _quotedExport = TS.import(script, game:GetService("ServerScriptService"), "tests", "moduleSyntax", "quotedExport")
local empty = _quotedExport[""]
local quote = _quotedExport['a"b']
local backslash = _quotedExport["a\\b"]
local unicodeBackslash = _quotedExport["a\u{005c}b"]
local mixed = _quotedExport["a\\b'\"c"]
local reserved = _quotedExport["end"]
local newline = _quotedExport["line\nbreak"]
local mutable = TS.import(script, game:GetService("ServerScriptService"), "tests", "moduleSyntax", "quotedMutableExport")
local _quotedReExport = TS.import(script, game:GetService("ServerScriptService"), "tests", "moduleSyntax", "quotedReExport")
local localValue = _quotedReExport["local\\key"]
local namespace = _quotedReExport['namespace"\\']
local reQuote = _quotedReExport['re"quoted']
local reBackslash = _quotedReExport["re\\slash"]
local reMixed = _quotedReExport["re\\'\"mixed"]
-- type-only import (import type {...}) -> transformImportDeclaration phaseModifier branch
local declared = TS.import(script, game:GetService("ServerScriptService"), "tests", "moduleSyntax", "renamedExport")
local _renamedExport = TS.import(script, game:GetService("ServerScriptService"), "tests", "moduleSyntax", "renamedExport")
local plain = _renamedExport.plain
local prototypeValue = _renamedExport.prototype
local renamedValue = _renamedExport.renamedValue
local star = TS.import(script, game:GetService("ServerScriptService"), "tests", "moduleSyntax", "starExport")
local typeOnly = TS.import(script, game:GetService("ServerScriptService"), "tests", "moduleSyntax", "typeOnlyReExport")
local typed = renamedValue
return function()
	it("should execute imports used only for side effects", function()
		local shape = {
			value = #effects,
		}
		expect(shape.value).to.equal(1)
		expect(effects[1]).to.equal("loaded")
	end)
	it("should resolve module trees without a regular import", function()
		local instance, parts = game:GetService("ServerScriptService"), { "tests", "moduleSyntax", "moduleTree" }
		for _, part in parts do
			instance = instance:WaitForChild(part)
		end
		local module = require(instance)
		expect(module.value).to.equal(42)
	end)
	it("should preserve named and anonymous default exports", function()
		expect(named()).to.equal(42)
		expect(anonymous()).to.equal(43)
		expect(DefaultClass.new().value).to.equal(44)
	end)
	it("should re-export values and elide type-only re-exports", function()
		local value = star.renamedValue
		expect(value).to.equal(1)
		expect(star.plain).to.equal(2)
		expect(star.RenamedType ~= nil).to.equal(false)
		expect(star.ImplicitType ~= nil).to.equal(false)
		expect(star.absent ~= nil).to.equal(false)
		expect(star.game).to.equal(game)
	end)
	it("should initialize exported variables that have no initializer", function()
		expect(declared.later).to.equal(nil)
		declared.initializeLater()
		expect(declared.later).to.equal(42)
		expect(prototypeValue).to.equal(42)
	end)
	it("should keep runtime export aliases separate from type-only aliases", function()
		expect(typeOnly.live).to.equal(2)
		expect(typeOnly.read()).to.equal(2)
		expect(typeOnly.hidden ~= nil).to.equal(false)
		expect(typeOnly.Value ~= nil).to.equal(false)
		expect(typeOnly.default ~= nil).to.equal(false)
	end)
	it("should resolve dynamic imports", function()
		local success, value = TS.Promise.new(function(resolve)
			resolve(TS.import(script, game:GetService("ServerScriptService"), "tests", "moduleSyntax", "renamedExport"))
		end):await()
		expect(success).to.equal(true)
		assert(success)
		expect(value.plain).to.equal(2)
	end)
	it("should support type-only imports and renamed exports", function()
		local object = {
			value = 42,
		}
		expect(object.value).to.equal(42)
		expect(typed).to.equal(1)
		expect(renamedValue).to.equal(1)
		expect(plain).to.equal(2)
	end)
	it("should preserve string-literal import and export names", function()
		expect(quote).to.equal(1)
		expect(backslash).to.equal(2)
		expect(unicodeBackslash).to.equal(2)
		expect(newline).to.equal(3)
		expect(mixed).to.equal(4)
		expect(empty).to.equal(5)
		expect(reserved).to.equal(6)
	end)
	it("should preserve renamed and namespace re-exports", function()
		expect(reQuote).to.equal(1)
		expect(reBackslash).to.equal(2)
		expect(reMixed).to.equal(4)
		expect(namespace['a"b']).to.equal(1)
		local values = namespace
		expect(values[string.char(97, 34, 98)]).to.equal(1)
		expect(values[string.char(97, 92, 98)]).to.equal(2)
		expect(values["line" .. string.char(10) .. "break"]).to.equal(3)
		expect(values[string.char(97, 92, 98, 39, 34, 99)]).to.equal(4)
		expect(localValue).to.equal(7)
	end)
	it("should preserve string-literal names for mutable exports", function()
		expect(mutable['a"b']).to.equal(10)
		expect(mutable["a\\b"]).to.equal(20)
		expect(mutable["a\\b'\"c"]).to.equal(30)
		expect(mutable[""]).to.equal(40)
		expect(mutable.increment()).to.equal(104)
		expect(mutable['a"b']).to.equal(11)
		expect(mutable["a\\b"]).to.equal(21)
		expect(mutable["a\\b'\"c"]).to.equal(31)
		expect(mutable[""]).to.equal(41)
	end)
	it("should preserve re-export names without renaming", function()
		local values = directReExport
		expect(values[""]).to.equal(5)
		expect(values[string.char(97, 34, 98)]).to.equal(1)
		expect(values[string.char(97, 92, 98)]).to.equal(2)
		expect(values[string.char(97, 92, 98, 39, 34, 99)]).to.equal(4)
		expect(values["end"]).to.equal(6)
		expect(values["line" .. string.char(10) .. "break"]).to.equal(3)
	end)
end
