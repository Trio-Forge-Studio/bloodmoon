-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("rbxts_include"):WaitForChild("RuntimeLib"))
local networking = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "bloodmoon", "networking")
local bloodmoon = TS.import(script, game:GetService("ReplicatedStorage"), "rbxts_include", "bloodmoon")
local function writeShoot(out, at, shoot, level)
	local aim, target = shoot.aim, shoot.target
	local aimX, aimY, aimZ = aim.X, aim.Y, aim.Z
	if (aimX + aimY + aimZ) * 0 ~= 0 then
		error(`aim: {aim} is not finite`, level)
	end
	if target % 1 ~= 0 or target < 0 or target > 65535 then
		error(`target: {target} does not fit in u16`, level)
	end
	buffer.writef32(out, at, aimX)
	buffer.writef32(out, at + 4, aimY)
	buffer.writef32(out, at + 8, aimZ)
	buffer.writeu16(out, at + 12, target)
	return at + 14
end
local function readShoot(data, at)
	local len = buffer.len(data)
	if at + 14 > len then
		return nil, "too short"
	end
	local aimX, aimY, aimZ = buffer.readf32(data, at), buffer.readf32(data, at + 4), buffer.readf32(data, at + 8)
	if (aimX + aimY + aimZ) * 0 ~= 0 then
		return nil, "aim: not finite"
	end
	local target = buffer.readu16(data, at + 12)
	return at + 14, {
		aim = Vector3.new(aimX, aimY, aimZ),
		target = target,
	}
end
local function sizeChat(chat)
	return 1 + #chat
end
local function writeChat(out, at, chat, level)
	if #chat > 200 then
		error(`{#chat} bytes are more than 200`, level)
	end
	at = bloodmoon.writeString(out, at, chat)
	return at
end
local function readChat(data, at)
	local chat
	at, chat = bloodmoon.readString(data, at)
	if not at then
		return nil, chat
	end
	if #chat > 200 then
		return nil, "longer than 200"
	end
	return at, chat
end
local function sizeEnemies(enemies)
	return (if #enemies < 255 then 1 else 5) + #enemies * 15
end
local function writeEnemies(out, at, enemies, level)
	if #enemies > 1000 then
		error(`{#enemies} entries are more than 1000`, level)
	end
	at = bloodmoon.writeCount(out, at, #enemies)
	for i = 1, #enemies do
		local enemy = enemies[i]
		local health, id, position = enemy.health, enemy.id, enemy.position
		if health % 1 ~= 0 or health < 0 or health > 100 then
			error(`[{i - 1}].health: {health} is not a u8 from 0 to 100`, level)
		end
		if id % 1 ~= 0 or id < 0 or id > 65535 then
			error(`[{i - 1}].id: {id} does not fit in u16`, level)
		end
		local positionX, positionY, positionZ = position.X, position.Y, position.Z
		if (positionX + positionY + positionZ) * 0 ~= 0 then
			error(`[{i - 1}].position: {position} is not finite`, level)
		end
		buffer.writeu8(out, at, health)
		buffer.writeu16(out, at + 1, id)
		buffer.writef32(out, at + 3, positionX)
		buffer.writef32(out, at + 7, positionY)
		buffer.writef32(out, at + 11, positionZ)
		at += 15
	end
	return at
end
local function readEnemies(data, at)
	local count
	at, count = bloodmoon.readCount(data, at, 15)
	if not at then
		return nil, count
	end
	if count > 1000 then
		return nil, "more than 1000"
	end
	local enemies = table.create(count)
	for i = 1, count do
		local health = buffer.readu8(data, at)
		if health > 100 then
			return nil, "[].health: outside its limits"
		end
		local id = buffer.readu16(data, at + 1)
		local positionX, positionY, positionZ = buffer.readf32(data, at + 3), buffer.readf32(data, at + 7), buffer.readf32(data, at + 11)
		if (positionX + positionY + positionZ) * 0 ~= 0 then
			return nil, "[].position: not finite"
		end
		enemies[i] = {
			health = health,
			id = id,
			position = Vector3.new(positionX, positionY, positionZ),
		}
		at += 15
	end
	return at, enemies
end
local function writeBuy(out, at, buy, level)
	local item = buy.item
	local itemNumber = if item == "bow" then 1 elseif item == "shield" then 2 elseif item == "sword" then 3 else nil
	if itemNumber == nil then
		error(`item: {item} is not of the type`, level)
	end
	buffer.writeu8(out, at, itemNumber)
	return at + 1
end
local function readBuy(data, at)
	local len = buffer.len(data)
	if at + 1 > len then
		return nil, "too short"
	end
	local itemNumber = buffer.readu8(data, at)
	local item = if itemNumber == 1 then "bow" elseif itemNumber == 2 then "shield" elseif itemNumber == 3 then "sword" else nil
	if item == nil then
		return nil, "item: unknown"
	end
	return at + 1, {
		item = item,
	}
end
local function writeBuyAnswer(out, at, buyAnswer, level)
	local bought, coins = buyAnswer.bought, buyAnswer.coins
	if coins - coins ~= 0 then
		error(`coins: {coins} is not a finite number`, level)
	end
	buffer.writeu8(out, at, if bought then 1 else 0)
	buffer.writef64(out, at + 1, coins)
	return at + 9
end
local function readBuyAnswer(data, at)
	local len = buffer.len(data)
	if at + 9 > len then
		return nil, "too short"
	end
	local flags = buffer.readu8(data, at)
	local coins = buffer.readf64(data, at + 1)
	if coins - coins ~= 0 then
		return nil, "coins: not finite"
	end
	return at + 9, {
		bought = bit32.btest(flags, 1),
		coins = coins,
	}
end
local function writeEnded(out, at, ended, level, beside)
	local winner = ended.winner
	buffer.writeu8(out, at, if winner == nil then 0 else 1)
	at += 1
	if winner ~= nil then
		table.insert(beside, winner)
	end
	return at
end
local function readEnded(data, at, depth, beside)
	local len = buffer.len(data)
	if at + 1 > len then
		return nil, "too short"
	end
	local flags = buffer.readu8(data, at)
	at += 1
	local winner
	if bit32.btest(flags, 1) then
		beside.at += 1
		winner = beside[beside.at]
		if typeof(winner) ~= "Instance" or not winner:IsA("Player") then
			beside.wrong = true
		end
	end
	return at, {
		winner = winner,
	}
end
-- Every call of `bloodmoon/networking`. In a game, one file makes the messages and both sides import it.
local shoot = networking.toServer("networking.shoot", 14, writeShoot, readShoot, {
	perSecond = 20,
})
local ready = networking.toServer("networking.ready")
local chat = networking.toServer("networking.chat", sizeChat, writeChat, readChat, {
	perSecond = 2,
})
local enemies = networking.toClient("networking.enemies", sizeEnemies, writeEnemies, readEnemies, {
	unreliable = true,
})
local buy = networking.request("networking.buy", TS.Promise, 1, writeBuy, readBuy, 9, writeBuyAnswer, readBuyAnswer, {
	timeout = 5,
})
local round = {
	ended = networking.toClient("networking.round/ended", 1, writeEnded, readEnded),
	restart = networking.request("networking.round/restart", TS.Promise),
}
local function client(npc, draw)
	networking.send(shoot, {
		target = npc.id,
		aim = npc.position,
	})
	networking.send(ready)
	local stop = networking.on(enemies, function(list)
		for _k, _v in list do
			draw(_v, _k - 1, list)
		end
		return nil
	end)
	networking.on(round.ended, function(_param)
		local winner = _param.winner
		if winner then
			print(winner.Name)
		end
		stop()
	end)
end
local shop = TS.async(function()
	local _binding = TS.await(networking.ask(buy, {
		item = "sword",
	}))
	local bought = _binding.bought
	local coins = _binding.coins
	if bought then
		print(coins)
	end
	TS.await(networking.ask(round.restart))
end)
local function server(list, players)
	networking.on(shoot, function(player, _param)
		local target = _param.target
		local aim = _param.aim
		return print(player.Name, target, aim)
	end)
	networking.on(ready, function(player)
		networking.sendTo(enemies, player, list)
		networking.sendExcept(enemies, player, list)
	end)
	networking.on(chat, function(player, text)
		return print(player.Name, #text)
	end)
	networking.sendAll(enemies, list)
	networking.sendTo(round.ended, players, {})
	networking.answer(buy, function(player, _param)
		local item = _param.item
		return {
			bought = item == "sword",
			coins = 10,
		}
	end)
	networking.answer(round.restart, TS.async(function()
		return print("again")
	end))
	networking.onRefused(function(player, reason, message)
		return print(player.Name, reason, message)
	end)
end
return {
	client = client,
	shop = shop,
	server = server,
	shoot = shoot,
	ready = ready,
	chat = chat,
	enemies = enemies,
	buy = buy,
	round = round,
}
