-- `Font` and `FontFace` of what shows text: two names of one value, and `FontFace` is what is kept.

local enum = require("./enum")
local font = require("./font")
local fonts = require("./fonts")
local missing = require("./missing")

-- parts: instances
return function(parts: any)
	local instances = parts.instances

	local function set_face(object: any, face: any)
		if object.FontFace ~= face then
			instances.set_quiet(object, "FontFace", face)
			instances.changed(object, "FontFace")
			instances.changed(object, "Font")
		end
	end

	for _, class in { "TextLabel", "TextButton", "TextBox" } do
		instances.define(class, {
			get = {
				Font = function(object: any): any
					return enum.library.Font[fonts.name(object.FontFace)]
				end,
			},
			set = {
				FontFace = set_face,
				Font = function(object: any, item: any)
					if item.Name == "Unknown" then
						missing.raise(`Setting {class}.Font to Unknown`, "what becomes of it is not known", 3)
					end
					set_face(object, font.fromEnum(item))
				end,
			},
		})
	end
end
