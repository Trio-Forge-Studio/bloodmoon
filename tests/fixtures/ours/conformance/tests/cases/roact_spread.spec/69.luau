-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
local Roact = TS.import(script, game:GetService("ReplicatedStorage"), "include", "node_modules", "@rbxts", "roact", "src", "ts")
local function test()
	do
		do
			local ButtonSize
			do
				local _inverse = {}
				ButtonSize = setmetatable({}, {
					__index = _inverse,
				})
				ButtonSize.Small = 0
				_inverse[0] = "Small"
				ButtonSize.Normal = 1
				_inverse[1] = "Normal"
				ButtonSize.Large = 2
				_inverse[2] = "Large"
			end
			local smallButtonProps = {
				Size = UDim2.new(0, 150, 0, 20),
				TextSize = 12,
			}
			local normalButtonProps = {
				Size = UDim2.new(0, 200, 0, 30),
				TextSize = 20,
			}
			local largeButtonProps = {
				Size = UDim2.new(0, 300, 0, 40),
				TextSize = 30,
			}
			local buttonRef = Roact.createRef()
			local MyButton
			do
				local super = Roact.Component
				MyButton = setmetatable({}, {
					__tostring = function()
						return "MyButton"
					end,
					__index = super,
				})
				MyButton.__index = MyButton
				function MyButton.new(...)
					local self = setmetatable({}, MyButton)
					return self:constructor(...) or self
				end
				function MyButton:constructor(...)
					super.constructor(self, ...)
				end
				function MyButton:render()
					local _binding = self.props
					local Size = _binding.Size
					local Text = _binding.Text
					local overloadProps = {
						Text = Text,
					}
					if Size == ButtonSize.Normal then
						local _fn = Roact.jsx
						local _attributes = {
							Ref = buttonRef,
						}
						for _k, _v in normalButtonProps do
							_attributes[_k] = _v
						end
						for _k, _v in overloadProps do
							_attributes[_k] = _v
						end
						return _fn("textbutton", _attributes)
					elseif Size == ButtonSize.Large then
						local _fn = Roact.jsx
						local _attributes = {
							Ref = buttonRef,
						}
						for _k, _v in largeButtonProps do
							_attributes[_k] = _v
						end
						for _k, _v in overloadProps do
							_attributes[_k] = _v
						end
						return _fn("textbutton", _attributes)
					elseif Size == ButtonSize.Small then
						local _fn = Roact.jsx
						local _attributes = {
							Ref = buttonRef,
						}
						for _k, _v in smallButtonProps do
							_attributes[_k] = _v
						end
						for _k, _v in overloadProps do
							_attributes[_k] = _v
						end
						return _fn("textbutton", _attributes)
					else
						error("Size specified not supported.", 0)
					end
				end
			end
			local largeButton = Roact.jsx(MyButton, {
				Size = ButtonSize.Large,
				Text = "Large Button",
			})
			local normalButton = Roact.jsx(MyButton, {
				Size = ButtonSize.Normal,
				Text = "Normal Button",
			})
			local smallButton = Roact.jsx(MyButton, {
				Size = ButtonSize.Small,
				Text = "Small Button",
			})
			expect((largeButton.props).Size).to.equal(ButtonSize.Large)
			expect((normalButton.props).Size).to.equal(ButtonSize.Normal)
			expect((smallButton.props).Size).to.equal(ButtonSize.Small)
			local buttons = { {
				button = largeButton,
				template = largeButtonProps,
			}, {
				button = normalButton,
				template = normalButtonProps,
			}, {
				button = smallButton,
				template = smallButtonProps,
			} }
			for _, button in buttons do
				Roact.mount(button.button)
				expect(buttonRef:getValue()).to.be.ok()
				expect(buttonRef:getValue().TextSize).to.equal(button.template.TextSize)
				expect(buttonRef:getValue().Size).to.equal(button.template.Size)
			end
		end
	end
end
return {
	test = test,
}
