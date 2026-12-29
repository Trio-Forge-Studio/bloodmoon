-- Where the objects of an interface are and how large: `AbsoluteSize` and the other properties that follow from many others, of
-- the object, of those above it and of those in it. `packages/layout` works them out, in the machine that runs this. Without that machine
-- (`engine`) these properties are absent.
--
-- Nothing happens until somebody asks, and until then this file is all there is of it: `./scene` is loaded then. A test that reads no size
-- takes no longer for it.

local enum = require("./enum")
local fonts = require("./font")
local kind = require("./kind")
local vectors = require("./vector")

-- What follows from the layout, and where in an answer it is: a Vector2 from there on, a number or a boolean.
local FOLLOWS: { [string]: { [string]: { at: number, kind: "pair" | "number" | "boolean", is_inner: boolean? } } } = {
	GuiBase2d = {
		AbsolutePosition = { at = 0, kind = "pair" },
		AbsoluteSize = { at = 2, kind = "pair" },
		AbsoluteRotation = { at = 4, kind = "number" },
	},
	ScrollingFrame = {
		AbsoluteCanvasSize = { at = 8, kind = "pair", is_inner = true },
		AbsoluteWindowSize = { at = 10, kind = "pair", is_inner = true },
	},
	UIGridStyleLayout = { AbsoluteContentSize = { at = 12, kind = "pair" } },
}
for _, class in { "TextLabel", "TextButton", "TextBox" } do
	FOLLOWS[class] = {
		TextBounds = { at = 5, kind = "pair", is_inner = true },
		TextFits = { at = 7, kind = "boolean", is_inner = true },
	}
end

export type Engine = { open: () -> any, solve: (scene: any, changes: buffer, size: number, answers: buffer?) -> buffer }

-- parts: instances, clock, engine, window (a Vector2)
return function(parts: any)
	local instances = parts.instances
	local all: { [string]: any } = {}

	local made: any
	local function scene(): any
		if not made then
			made = require("./scene")({
				instances = instances,
				clock = parts.clock,
				engine = parts.engine,
				window = parts.window,
				all = all,
			})
		end
		return made
	end

	for class, names in FOLLOWS do
		local getters = {}
		for name, about in names do
			all[name] = about
			getters[name] = function(object: any): any
				return scene().get(object, name, 3)
			end
		end
		instances.define(class, {
			get = getters,
			-- `Changed` tells of these properties too.
			opened = {
				Changed = function(object: any)
					for name in names do
						scene().hear(object, name)
					end
					if class ~= "GuiBase2d" and instances.is_a(object, "GuiBase2d") then
						for name in FOLLOWS.GuiBase2d do
							scene().hear(object, name)
						end
					end
				end,
			},
		})
	end

	-- Somebody asked for the signal of a property.
	instances.watch_signals(function(object: any, name: string)
		if all[name] then
			scene().hear(object, name)
		end
	end)

	instances.define("ScrollingFrame", {
		set = {
			CanvasPosition = function(object: any, wanted: any)
				if made or wanted ~= vectors.Vector2.zero then
					scene().scroll(object, wanted)
				end
			end,
		},
	})

	instances.define("TextService", {
		methods = {
			GetTextSize = function(_: any, words: any, height: any, font: any, room: any): any
				kind.argument(words, "string", 1, "GetTextSize")
				kind.argument(height, "number", 2, "GetTextSize")
				kind.argument(room, "Vector2", 4, "GetTextSize")
				local face = fonts.fromEnum(enum.item(font, "Font", 3, "GetTextSize"))
				return scene().measure("This GetTextSize", words, height, face, room.X, false)
			end,
			GetTextBoundsAsync = function(_: any, asked: any): any
				kind.argument(asked, "Instance", 1, "GetTextBoundsAsync")
				return scene().measure("This GetTextBoundsAsync", asked.Text, asked.Size, asked.Font, asked.Width, instances.get(asked, "RichText") == true)
			end,
		},
	})
end
