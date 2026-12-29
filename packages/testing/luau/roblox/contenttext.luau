-- `ContentText`: the text that a person reads, without the tags of `RichText`. It is told after `Text`, as in Studio 0.751.

local missing = require("./missing")

return function(instances: any)
	local function content(self: any): string
		if self.RichText and string.find(self.Text, "[<&]") then
			missing.raise("ContentText of a RichText with tags", nil, 3)
		end
		return self.Text
	end
	for _, class in { "TextLabel", "TextButton", "TextBox" } do
		instances.define(class, { get = { ContentText = content } })
	end
	for _, class in { "TextLabel", "TextButton" } do
		instances.define(class, {
			set = {
				Text = function(self: any, text: string)
					if self.Text ~= text then
						instances.set(self, "Text", text)
						instances.changed(self, "ContentText")
					end
				end,
			},
		})
	end
end
