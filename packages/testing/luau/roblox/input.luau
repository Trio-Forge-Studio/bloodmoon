-- What a person does. The world is a desktop with a mouse and a keyboard, in a window of one size, and nobody touches them:
-- a test fires the events itself. The rest of the hardware is absent.

local enum = require("./enum")
local kind = require("./kind")
local vectors = require("./vector")

local WINDOW = vectors.Vector2.new(1280, 720)

local function always(value: any)
	return function(): any
		return value
	end
end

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

-- parts: instances
return function(parts: any)
	local instances = parts.instances
	local Vector2 = vectors.Vector2
	local NONE = enum.library.UserInputType.None

	-- What was set, or what it is before.
	local function or_else(name: string, value: any)
		return function(self: any): any
			local set = instances.get(self, name)
			return if set == nil then value else set
		end
	end

	local function nobody(argument: string, method: string)
		return function(_: any, item: any): boolean
			if kind.typeof(item) ~= "EnumItem" or not item:IsA(argument) then
				error(`Unable to cast {kind.typeof(item)} to {argument} in {method}`, 2)
			end
			return false
		end
	end

	local function empty(): { any }
		return {}
	end

	instances.define("UserInputService", {
		methods = {
			IsKeyDown = nobody("KeyCode", "IsKeyDown"),
			IsMouseButtonPressed = nobody("UserInputType", "IsMouseButtonPressed"),
			GetKeysPressed = empty,
			GetMouseButtonsPressed = empty,
			GetConnectedGamepads = empty,
			GetMouseLocation = always(Vector2.zero),
			GetMouseDelta = always(Vector2.zero),
			GetLastInputType = always(NONE),
			GetFocusedTextBox = always(nil),
		},
		get = {
			KeyboardEnabled = always(true),
			MouseEnabled = always(true),
			TouchEnabled = always(false),
			GamepadEnabled = always(false),
			VREnabled = always(false),
			AccelerometerEnabled = always(false),
			GyroscopeEnabled = always(false),
			OnScreenKeyboardVisible = always(false),
			PreferredInput = always(enum.library.PreferredInput.KeyboardAndMouse),
			MouseIcon = or_else("MouseIcon", ""),
			MouseDeltaSensitivity = or_else("MouseDeltaSensitivity", 1),
			ModalEnabled = or_else("ModalEnabled", false),
		},
	})
	-- Nobody types, so no box has the focus. `CaptureFocus` is absent.
	-- Its cursor stays where it was set all the same, as Roblox Studio 0.751 showed it.
	local cursors: { [any]: Cursor } = setmetatable({}, { __mode = "k" }) :: any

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

	instances.define("TextBox", {
		methods = { IsFocused = always(false), ReleaseFocus = function() end },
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
			end,
		},
	})
	instances.define("Camera", { get = { ViewportSize = always(WINDOW) } })
	-- An input a test makes: nothing yet.
	instances.define("InputObject", {
		get = {
			KeyCode = or_else("KeyCode", enum.library.KeyCode.None),
			UserInputType = or_else("UserInputType", NONE),
			UserInputState = or_else("UserInputState", enum.library.UserInputState.Begin),
			Position = or_else("Position", vectors.Vector3.zero),
			Delta = or_else("Delta", vectors.Vector3.zero),
		},
	})

	-- Actions are taken and never happen. What asks about them is absent.
	local function bind(method: string)
		return function(_: any, name: any, work: any, button: any)
			kind.argument(name, "string", 1, method)
			kind.argument(work, "function", 2, method)
			kind.argument(button, "boolean", 3, method)
		end
	end
	instances.define("ContextActionService", {
		methods = {
			BindAction = bind("BindAction"),
			BindActionAtPriority = bind("BindActionAtPriority"),
			UnbindAction = function(_: any, name: any)
				kind.argument(name, "string", 1, "UnbindAction")
			end,
			UnbindAllActions = function() end,
		},
	})
end
