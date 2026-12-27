-- Runs what `networking.ts` became on a server and two clients.
local newWorld = require("./world.help")
local fs = require("@lune/fs")
local Vector3 = require("@lune/roblox").Vector3

return function(fixture: string, kit: string)
	local text = string.gsub(fs.readFile(fixture), "\nlocal TS = require[^\n]*", "")
	local names = {}
	for name in string.gmatch(text, 'networking%.%w+%("([^"]+)"') do
		table.insert(names, name)
	end
	table.sort(names)
	assert(table.concat(names, " ") == "networking.buy networking.chat networking.enemies networking.ready networking.round/ended networking.round/restart networking.shoot")
	local world = newWorld(`{kit}/networking/init.luau`, `{kit}/../oracle/node_modules/roblox-ts/include/Promise.luau`, "c0de", names, 2)
	local server = world.server.run(text)
	local out = world.printed
	local one, two = world.clients[1].run(text), world.clients[2].run(text)
	local list = {}
	for i = 1, 20 do
		list[i] = { id = i, position = Vector3.new(i, 0, -i), health = 100 }
	end
	server.server(list, { world.clients[2].player })
	local drawn = { 0, 0 }
	one.client(list[7], function(enemy)
		assert(enemy.position == Vector3.new(enemy.id, 0, -enemy.id) and enemy.health == 100)
		drawn[1] += 1
	end)
	two.client(list[8], function() drawn[2] += 1 end)
	one.shop()
	world.clients[2].net.send(two.chat, "hello")
	world.step(12)

	assert(#world.errors == 0, world.errors[1])
	assert(#world.warnings == 0, world.warnings[1])
	table.sort(out)
	-- The first gets the list by `sendAll` and by the `ready` of each player. The second stops listening before: its round ended.
	assert(table.concat(out, "; ") == "10; Player1 7 7, 0, -7; Player2 5; Player2 8 8, 0, -8; again", table.concat(out, "; "))
	assert(drawn[1] == 60 and drawn[2] == 0, `{drawn[1]} {drawn[2]}`)

	-- A value that does not fit, and a cheater's bytes.
	local ok, why = pcall(world.clients[1].net.send, one.shoot, { target = 70000, aim = Vector3.zero })
	assert(not ok and string.find(tostring(why), "target: 70000 does not fit in u16", 1, true), why)
	ok, why = pcall(world.clients[1].net.send, one.chat, string.rep("a", 201))
	assert(not ok, "a string of 201 bytes")
	table.clear(out)
	for i in names do
		for size = 0, 40 do
			local data = buffer.create(size + 1)
			buffer.fill(data, 0, 255)
			buffer.writeu8(data, 0, i)
			world.cheat(world.clients[1], data)
		end
	end
	world.step(3)
	assert(#world.errors == 0, world.errors[1])
	assert(#out > 200, "what was refused")
end
