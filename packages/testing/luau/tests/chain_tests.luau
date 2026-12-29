local matching = require("./matching")
local fails, raises = matching.fails, matching.raises
local make = require("../chain").make
local help = require("./roblox_world")

local host = table.clone(matching.host)
host.env = {
	type = function(value): string
		return if host.typeof(value) == type(value) then type(value) else "userdata"
	end,
}
local expect = make(host).expect

local tests = {}

function tests.words_without_a_meaning()
	expect(1).to.be.equal(1)
	expect(1).to.have.been.equal(1)
	expect(1).was.at.equal(1)
	expect(1).to:equal(1)
	raises(function()
		expect(1).to.look.equal(1)
	end, "expect(...).look is not in TestEZ")
end

function tests.never()
	expect(1).never.to.equal(2)
	expect(1).to.never.equal(2)
	expect(1).never.never.to.equal(1)
	-- It ends with the matcher.
	expect(5).never.to.equal(6).to.equal(5)
	fails(function()
		expect(5).never.to.equal(6).to.equal(6)
	end, "expect(received).to.equal(expected)\n\nExpected: 6\nReceived: 5")
end

function tests.equal()
	local shared = {}
	expect(shared).to.equal(shared)
	expect(nil).to.equal(nil)
	expect(matching.host.vector(1, 2)).to.equal(matching.host.vector(1, 2))
	local problem = fails(function()
		expect("a").to.equal("b")
	end, 'expect(received).to.equal(expected)\n\nExpected: "b"\nReceived: "a"')
	assert(problem.expected == '"b"' and problem.received == '"a"')
	assert(string.find(problem.trace, "chain_tests"))
	fails(function()
		expect("a").never.to.equal("a")
	end, 'expect(received).never.to.equal(expected)\n\nExpected: never "a"\nReceived:       "a"')
	fails(
		function()
			expect({ 1 }).to.equal({ 1 })
		end,
		"expect(received).to.equal(expected)\n\nExpected: [1]\n"
			.. "Received: [1], which is another table: equal() does not look inside"
	)
end

function tests.ok()
	expect(1).to.be.ok()
	expect(false).to.be.ok()
	expect(nil).never.to.be.ok()
	fails(function()
		expect(nil).to.be.ok()
	end, "expect(received).to.be.ok()\n\nExpected: a value that is not nil\nReceived: nil")
	fails(function()
		expect(1).to.never.be.ok()
	end, "expect(received).never.to.be.ok()\n\nExpected: never a value that is not nil\nReceived:       1")
end

function tests.a()
	expect(1).to.be.a("number")
	expect({}).to.be.an("table")
	expect(1).never.to.be.a("string")
	fails(function()
		expect(1).to.be.a("string")
	end, "expect(received).to.be.a(type)\n\nExpected: string\nReceived: number, 1")
	fails(function()
		expect(1).never.to.be.a("number")
	end, "expect(received).never.to.be.a(type)\n\nExpected: never number\nReceived:       number, 1")
	fails(function()
		expect(1).to.be.a(nil)
	end, "expect(received).to.be.a(type)\n\nMatcher error: the type must be a string, not nil")
end

function tests.a_takes_what_either_testez_takes()
	local world = help.world()
	local env = world.env
	local of_roblox = make({ typeof = world.typeof, env = env }).expect
	local values = {
		{ env.Vector2.new(1, 2), "userdata", "Vector2" },
		{ env.Vector3.new(1, 2, 3), "vector", "Vector3" },
		{ env.Instance.new("Folder"), "userdata", "Instance" },
	}
	for _, value in values do
		for at = 2, 3 do
			-- One of the two passes each of these.
			of_roblox(value[1]).to.be.a(value[at])
			of_roblox(value[1]).never.to.be.a(value[at])
		end
		of_roblox(value[1]).never.to.be.a("table")
		local _, problem = pcall(function()
			of_roblox(value[1]).to.be.a("table")
		end)
		local received = `Received: {value[3]} (type: {value[2]}), `
		assert(string.find(problem.message, received, 1, true), problem.message)
	end
	fails(function()
		expect(matching.host.vector(1, 2)).to.be.a("Vector3")
	end, "expect(received).to.be.a(type)\n\nExpected: Vector3\nReceived: Vector2 (type: userdata), Vector2(1, 2)")
end

function tests.near()
	expect(0.1 + 0.2).to.be.near(0.3)
	expect(1).to.be:near(1.1, 0.2)
	expect(1).never.to.be.near(1.1)
	fails(function()
		expect(1).to.be.near(1.5, 0.1)
	end, "expect(received).to.be.near(expected, limit)\n\nExpected: 1.5 within 0.1\nReceived: 1")
	fails(function()
		expect(1).never.to.be.near(1.5, 1)
	end, "expect(received).never.to.be.near(expected, limit)\n\nExpected: never 1.5 within 1\nReceived:       1")
	fails(
		function()
			expect(nil).to.be.near(1)
		end,
		"expect(received).to.be.near(expected, limit)\n\nMatcher error: the received value must be a number, not nil"
	)
end

function tests.throw()
	local function boom()
		error("boom", 0)
	end
	expect(boom).to.throw()
	expect(boom).to:throw("oo")
	expect(boom).never.to.throw("bang")
	expect(print).never.to.throw("boom")
	expect(function()
		error(setmetatable({}, {
			__tostring = function()
				return "an object"
			end,
		}))
	end).to.throw("object")
	fails(function()
		expect(function() end).to.throw()
	end, "expect(received).to.throw()\n\nExpected: an error\nReceived: nothing, it did not throw")
	fails(function()
		expect(boom).to.throw("bang")
	end, 'expect(received).to.throw(text)\n\nExpected: an error with "bang"\nReceived: "boom"')
	fails(function()
		expect(boom).never.to.throw()
	end, 'expect(received).never.to.throw()\n\nExpected: never an error\nReceived:       "boom"')
	fails(function()
		expect(boom).never.to.throw("boom")
	end, 'expect(received).never.to.throw(text)\n\nExpected: never an error with "boom"\nReceived:       "boom"')
end

function tests.extend()
	local own = make(host)
	local expect = own.expect
	own.enter()
	expect:extend({
		double = function(received, expected)
			return { pass = received == expected * 2, message = `not twice {expected}` }
		end,
	})
	expect(4).to.be.double(2)
	expect(4).to.be:double(2)
	expect(5).never.to.be.double(2)
	fails(function()
		expect(5).to.be.double(2)
	end, "not twice 2")
	fails(function()
		expect(4).never.to.be.double(2)
	end, "not twice 2")
	raises(function()
		expect.extend({ double = print })
	end, 'Cannot reassign "double" in expect.extend')
	raises(function()
		expect.extend({ equal = print })
	end, 'Cannot overwrite matcher "equal"; it already exists')
	own.enter()
	expect.extend({ triple = function() return true end })
	expect(4).to.be.double(2)
	raises(function()
		expect(1).to.be.triple()
	end, "triple of expect.extend must give")
	own.leave()
	raises(function()
		expect(1).to.be.triple()
	end, "expect(...).triple is not in TestEZ")
	own.leave()
	raises(function()
		expect(1).to.be.double()
	end, "expect(...).double is not in TestEZ")
end

return tests
