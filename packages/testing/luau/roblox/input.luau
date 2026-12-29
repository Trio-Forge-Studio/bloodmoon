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

-- parts: instances, window (a Vector2, or nil). Gives the size of the window.
return function(parts: any): any
	local instances = parts.instances
	local window = parts.window or WINDOW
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
	-- The cursor is at -1 while nobody edits the box, also when a place was set.
	instances.define("TextBox", {
		methods = { IsFocused = always(false), ReleaseFocus = function() end },
		get = { CursorPosition = always(-1), SelectionStart = always(-1) },
		set = { CursorPosition = function() end, SelectionStart = function() end },
	})
	instances.define("Camera", { get = { ViewportSize = always(window) } })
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
	return window
end
