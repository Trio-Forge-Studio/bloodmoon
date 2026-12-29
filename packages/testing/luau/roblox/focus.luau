-- The TextBox with the focus: at most one at each computer, that of a player or the world's own. Nobody types, so a test
-- takes the focus with `CaptureFocus` and writes `Text` itself. All of it is as Roblox Studio 0.751 showed it, in this order.

local kind = require("./kind")

-- Stands for the world's own computer while there is no player: later it is that of the first one.
local OWN = table.freeze({})

-- Where the letter with this byte begins.
local function letter_at(text: string, place: number): number
	while place > 1 and bit32.band(string.byte(text, place) or 0, 0xC0) == 0x80 do
		place -= 1
	end
	return place
end

-- A cursor or the start of a selection: -1 for none, or from 1 to behind the last byte.
local function fitted(text: string, wanted: number): number
	return if wanted < 0 then -1 else letter_at(text, math.clamp(wanted, 1, #text + 1))
end

type Cursor = { CursorPosition: number, SelectionStart: number }

-- parts: instances, clock, players
return function(parts: any)
	local instances, clock, players = parts.instances, parts.clock, parts.players
	-- The box by computer, which is a player or OWN. It keeps the place while its cursor is at -1, though it says then that
	-- it has no focus.
	local focused: { [any]: any } = {}
	local is_nowhere: { [any]: boolean } = {}
	-- Every box has a cursor, also one that never had the focus. As every property it is the same for all players.
	local cursors: { [any]: Cursor } = setmetatable({}, { __mode = "k" }) :: any
	-- UserInputService, when somebody has asked for it.
	local service: any = nil

	local function computer(): any
		local first = players.client()
		if first and focused[OWN] then
			-- The first player came after it.
			focused[first], is_nowhere[first] = focused[OWN], is_nowhere[OWN]
			focused[OWN], is_nowhere[OWN] = nil, nil
		end
		return clock.player() or first or OWN
	end

	-- Only what listens at that computer hears of it.
	local function tell(where: any, object: any, name: string, ...: any)
		instances.fire_for(instances.event(object, name), function(owner: any): boolean
			-- Code of no player is the first one's too.
			return (owner.player or players.client() or OWN) == where
		end, ...)
	end

	local function cursor_of(box: any): Cursor
		local found = cursors[box]
		if not found then
			found = { CursorPosition = 1, SelectionStart = -1 }
			cursors[box] = found
		end
		return found
	end

	local function move(box: any, cursor: number, selection: number)
		local now = cursor_of(box)
		local moved, chosen = now.CursorPosition ~= cursor, now.SelectionStart ~= selection
		now.CursorPosition, now.SelectionStart = cursor, selection
		if moved then
			instances.changed(box, "CursorPosition")
		end
		if chosen then
			instances.changed(box, "SelectionStart")
		end
	end

	local function has_focus(box: any): boolean
		local where = computer()
		return focused[where] == box and not is_nowhere[where]
	end

	local function release(where: any, entered: boolean)
		local box = focused[where]
		focused[where], is_nowhere[where] = nil, nil
		move(box, -1, -1)
		-- No InputObject, as nobody pressed anything.
		tell(where, box, "FocusLost", entered, nil)
		if service then
			tell(where, service, "TextBoxFocusReleased", box)
		end
	end

	local function capture(box: any)
		if has_focus(box) then
			return
		end
		local where = computer()
		-- Outside the game a box says `Focused` and moves its cursor, and has no focus all the same.
		local is_in = instances.in_game(box)
		if is_in then
			local before = focused[where]
			focused[where], is_nowhere[where] = box, nil
			if before and before ~= box then
				-- It keeps its cursor, and UserInputService says nothing of it.
				tell(where, before, "FocusLost", false, nil)
			end
		end
		-- Whoever hears of a step may have given the focus to another.
		local function goes_on(): boolean
			return not is_in or focused[where] == box
		end
		if goes_on() and box.ClearTextOnFocus then
			box.Text = ""
		end
		if goes_on() then
			move(box, #box.Text + 1, -1)
		end
		if goes_on() then
			tell(where, box, "Focused")
			if is_in and service then
				tell(where, service, "TextBoxFocused", box)
			end
		end
	end

	instances.define("TextBox", {
		methods = {
			CaptureFocus = function(self: any)
				kind.itself(self, "CaptureFocus")
				capture(self)
			end,
			ReleaseFocus = function(self: any, entered: any)
				kind.itself(self, "ReleaseFocus")
				if focused[computer()] == self then
					release(computer(), if entered then true else false)
				end
			end,
			IsFocused = function(self: any): boolean
				kind.itself(self, "IsFocused")
				return has_focus(self)
			end,
		},
		get = {
			CursorPosition = function(self: any): number
				return cursor_of(self).CursorPosition
			end,
			SelectionStart = function(self: any): number
				return cursor_of(self).SelectionStart
			end,
		},
		set = {
			CursorPosition = function(self: any, wanted: number)
				local where = computer()
				if focused[where] == self then
					is_nowhere[where] = if wanted < 0 then true else nil
				end
				move(self, fitted(self.Text, wanted), cursor_of(self).SelectionStart)
			end,
			SelectionStart = function(self: any, wanted: number)
				move(self, cursor_of(self).CursorPosition, fitted(self.Text, wanted))
			end,
			Text = function(self: any, text: string)
				if self.Text == text then
					return
				end
				instances.set_quiet(self, "Text", text)
				-- Only what is behind the new text moves, and it is told first.
				local now = cursor_of(self)
				move(self, fitted(text, now.CursorPosition), fitted(text, now.SelectionStart))
				instances.changed(self, "Text")
				instances.changed(self, "ContentText")
			end,
		},
	})

	instances.define("UserInputService", {
		begin = function(made: any)
			service = made
		end,
		methods = {
			GetFocusedTextBox = function(): any
				local box = focused[computer()]
				return if box and has_focus(box) then box else nil
			end,
		},
	})

	-- One that is only hidden or no longer editable keeps the focus.
	instances.when_gone(function()
		if next(focused) == nil then
			return
		end
		for where, box in table.clone(focused) do
			if where ~= OWN and not instances.in_game(where) then
				-- The player left, and nobody is there to hear of it.
				focused[where], is_nowhere[where] = nil, nil
			elseif focused[where] == box and not instances.in_game(box) then
				release(where, false)
			end
		end
	end)
end
