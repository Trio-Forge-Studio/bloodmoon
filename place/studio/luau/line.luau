--!strict
-- One WebSocket to a program: hands on the packets, says that we are here, and notices when nobody answers.
local packet = require("./packet")
local types = require("./types")

export type Line = {
	-- Waits for the connection, if that is not open yet.
	send: (value: any) -> (),
	close: () -> (),
	is_open: () -> boolean,
}

export type Listener = {
	opened: () -> (),
	packet: (new: types.Packet) -> (),
	-- A packet is missing, or came in a way that cannot be read.
	missed: (is_damaged: boolean) -> (),
	-- The program does not know what came after `after`.
	again: () -> (),
	-- It is over, and why if something is wrong. `close` says nothing here.
	closed: (why: string?) -> (),
}

local line = {}

local BETWEEN_SIGNS = 10
local SILENCE = 15

-- How the address of a WebSocket begins for this Studio: when one way fails, the next try takes the other.
local scheme = "ws"

-- Asks for all changes after the one with the number `after`. `number` gives the last one that is in the place.
function line.open(studio: types.Studio, way: string, after: number, number: () -> number, on: Listener): Line
	local is_alive, is_open = true, false
	local socket: types.Socket? = nil
	local outbox: { string } = {}
	local received = after
	local behind: number? = nil
	-- Since when an answer is waited for.
	local asked_at: number? = studio.clock()

	local function close()
		is_alive = false
		if socket then
			pcall(socket.close)
		end
	end

	local function finish(why: string?)
		if is_alive then
			close()
			on.closed(why)
		end
	end

	local function refuse(why: string)
		scheme = if scheme == "ws" then "http" else "ws"
		finish(`Studio cannot open the connection for changes: {why}`)
	end

	local function send(value: any)
		local text = studio.encode(value)
		if not is_alive then
			return
		elseif is_open and socket then
			pcall(socket.send, text)
		else
			table.insert(outbox, text)
		end
	end

	local function hear(text: string)
		asked_at = nil
		if packet.is(text) then
			local is_read, new = pcall(packet.read, text, studio.decode)
			if is_read then
				received = math.max(received, new.number)
				on.packet(new)
			else
				on.missed(true)
			end
			return
		end
		local is_json, said = pcall(studio.decode, text)
		if not is_json or type(said) ~= "table" then
			on.missed(true)
		elseif said.again then
			on.again()
			finish()
		elseif type(said.here) == "number" then
			-- What is missing now may still be on its way, but not what was already missing the last time.
			if behind and received < behind then
				received = behind
				on.missed(false)
			end
			behind = said.here
		end
	end

	local is_done, made = pcall(studio.connect, `{scheme}://{way}&after={string.format("%.0f", after)}`, {
		opened = function()
			is_open = true
			asked_at = nil
			for _, text in outbox do
				pcall((socket :: types.Socket).send, text)
			end
			table.clear(outbox)
			on.opened()
		end,
		message = function(text)
			if is_alive then
				hear(text)
			end
		end,
		closed = function(why)
			if is_open or why == "" then
				finish()
			elseif is_alive then
				refuse(why)
			end
		end,
	})
	if not is_done then
		refuse(tostring(made))
	else
		socket = made
		if not is_alive then
			close()
		end
	end

	studio.spawn(function()
		local signed_at = studio.clock()
		while is_alive do
			studio.wait(0.5)
			local now = studio.clock()
			if asked_at and now - asked_at >= SILENCE then
				finish("The program does not answer any more.")
			elseif is_open and now - signed_at >= BETWEEN_SIGNS then
				signed_at = now
				asked_at = asked_at or now
				send({ here = number() })
			end
		end
	end)

	return {
		send = send,
		close = close,
		is_open = function()
			return is_open
		end,
	}
end

return line
