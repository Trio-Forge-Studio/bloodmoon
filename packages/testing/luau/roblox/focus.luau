-- The TextBox with the focus: at most one at each computer, that of a player or the world's own. Nobody types, so a test
-- takes the focus with `CaptureFocus` and writes `Text` itself.
--
-- What a mark `Studio has to confirm` stands for was chosen as most likely, as Roblox's documentation is silent about it.

local kind = require("./kind")

-- Stands for the world's own computer.
local OWN = table.freeze({})

-- parts: instances, clock, players
return function(parts: any)
	local instances, clock, players = parts.instances, parts.clock, parts.players
	-- By computer: the box, and where its cursor is and its selection starts.
	local focused: { [any]: any } = {}
	-- UserInputService, when somebody has asked for it.
	local service: any = nil

	local function computer(): any
		local player = clock.player()
		return if player == nil or player == players.client() then OWN else player
	end

	-- Only what listens at that computer hears of it.
	local function tell(where: any, object: any, name: string, ...: any)
		instances.fire_for(instances.event(object, name), function(owner: any): boolean
			if where == OWN then
				return owner.player == nil or owner.player == players.client()
			end
			return owner.player == where
		end, ...)
	end

	-- A cursor or the start of a selection: -1 for none, or from 1 to behind the last byte.
	local function move(entry: any, field: string, name: string, wanted: number)
		-- Studio has to confirm: cursor to 100, cursor to 0, cursor to -1, selection from 2 (what is out of the text)
		-- Studio has to confirm: cursor to 3 (a place inside a letter of more than one byte stays there)
		local now = if wanted < 0 then -1 else math.clamp(wanted, 1, #entry.box.Text + 1)
		if entry[field] ~= now then
			entry[field] = now
			instances.changed(entry.box, name)
		end
	end

	local function release(where: any, entered: boolean)
		local entry = focused[where]
		if not entry then
			return
		end
		focused[where] = nil
		local box = entry.box
		if entry.cursor ~= -1 then
			instances.changed(box, "CursorPosition")
		end
		if entry.selection ~= -1 then
			instances.changed(box, "SelectionStart")
		end
		-- Studio has to confirm: ReleaseFocus(true) (the order, and that no InputObject comes with a script's release)
		tell(where, box, "FocusLost", entered, nil)
		if service then
			tell(where, service, "TextBoxFocusReleased", box)
		end
	end

	local function capture(box: any)
		-- Studio has to confirm: CaptureFocus outside the game
		if not instances.in_game(box) then
			return
		end
		-- Studio has to confirm: CaptureFocus of one that isn't visible (it takes the focus)
		-- A box that is not editable takes it: the documentation of TextEditable says that it can be cleared on focus.
		-- Studio has to confirm: CaptureFocus of one that isn't editable
		local where = computer()
		local before = focused[where]
		if before then
			-- Studio has to confirm: CaptureFocus again (nothing happens)
			if before.box == box then
				return
			end
			-- Studio has to confirm: another box takes it (clears its text) (the first loses it before)
			release(where, false)
			-- One that heard of it has taken the focus itself.
			if focused[where] then
				return
			end
		end
		local entry = { box = box, cursor = -1, selection = -1 }
		focused[where] = entry
		-- Studio has to confirm: another box takes it (clears its text) (`CaptureFocus` clears as a click does)
		if box.ClearTextOnFocus then
			box.Text = ""
		end
		-- Studio has to confirm: CaptureFocus (the cursor goes behind the text, and the order of what is heard)
		if focused[where] == entry then
			move(entry, "cursor", "CursorPosition", #box.Text + 1)
		end
		if focused[where] == entry then
			tell(where, box, "Focused")
			if service then
				tell(where, service, "TextBoxFocused", box)
			end
		end
	end

	local function held(box: any): any
		local entry = focused[computer()]
		return if entry and entry.box == box then entry else nil
	end

	instances.define("TextBox", {
		methods = {
			CaptureFocus = function(self: any)
				kind.itself(self, "CaptureFocus")
				capture(self)
			end,
			ReleaseFocus = function(self: any, entered: any)
				kind.itself(self, "ReleaseFocus")
				if held(self) then
					release(computer(), if entered then true else false)
				end
			end,
			IsFocused = function(self: any): boolean
				kind.itself(self, "IsFocused")
				return held(self) ~= nil
			end,
		},
		get = {
			CursorPosition = function(self: any): number
				local entry = held(self)
				return if entry then entry.cursor else -1
			end,
			SelectionStart = function(self: any): number
				local entry = held(self)
				return if entry then entry.selection else -1
			end,
		},
		set = {
			-- Without the focus nothing is kept.
			CursorPosition = function(self: any, wanted: number)
				local entry = held(self)
				if entry then
					move(entry, "cursor", "CursorPosition", wanted)
				end
			end,
			SelectionStart = function(self: any, wanted: number)
				local entry = held(self)
				if entry then
					move(entry, "selection", "SelectionStart", wanted)
				end
			end,
			Text = function(self: any, text: string)
				if self.Text == text then
					return
				end
				instances.set(self, "Text", text)
				-- Studio has to confirm: Text set to a shorter one, Text set to a longer one (only what is behind moves)
				for _, entry in table.clone(focused) do
					if entry.box == self then
						move(entry, "cursor", "CursorPosition", entry.cursor)
						move(entry, "selection", "SelectionStart", entry.selection)
					end
				end
			end,
		},
	})

	instances.define("UserInputService", {
		begin = function(made: any)
			service = made
		end,
		methods = {
			GetFocusedTextBox = function(): any
				local entry = focused[computer()]
				return if entry then entry.box else nil
			end,
		},
	})

	-- Studio has to confirm: CaptureFocus, then Parent = nil, and CaptureFocus, then Destroy (the focus is lost, as if by a
	-- script)
	-- Studio has to confirm: CaptureFocus, then Visible = false, and CaptureFocus, then TextEditable = false (it stays)
	instances.when_gone(function(object: any)
		if next(focused) == nil then
			return
		end
		for where, entry in table.clone(focused) do
			if entry.box == object then
				release(where, false)
			end
		end
	end)
end
