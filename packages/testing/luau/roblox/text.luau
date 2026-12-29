-- `Font` and `FontFace` of what shows text: two names of one value, and `FontFace` is what is kept.
-- So are `FontSize` and `TextSize`, of which `TextSize` is kept.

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

	local function set_size(object: any, size: number)
		if object.TextSize ~= size then
			instances.set_quiet(object, "TextSize", size)
			instances.changed(object, "TextSize")
			instances.changed(object, "FontSize")
		end
	end

	for _, class in { "TextLabel", "TextButton", "TextBox" } do
		instances.define(class, {
			get = {
				Font = function(object: any): any
					return enum.library.Font[fonts.name(object.FontFace)]
				end,
				FontSize = function(object: any): any
					-- Between two of them the next one up, as Studio 0.751 gave for 7, 13, 15, 50 and 97.
					local found: any, least = enum.library.FontSize.Size96, 96
					for _, item in enum.library.FontSize:GetEnumItems() do
						local size = tonumber(string.sub(item.Name, 5)) :: number
						if size >= object.TextSize and size < least then
							found, least = item, size
						end
					end
					return found
				end,
			},
			set = {
				FontFace = set_face,
				TextSize = set_size,
				FontSize = function(object: any, item: any)
					set_size(object, tonumber(string.sub(item.Name, 5)) :: number)
				end,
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
