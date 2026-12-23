-- Compiled with roblox-ts v3.0.0-dev-d850993
local TS = require(game:GetService("ReplicatedStorage"):WaitForChild("include"):WaitForChild("RuntimeLib"))
-- @jsxFrag Roact.Fragment
local Roact = TS.import(script, game:GetService("ReplicatedStorage"), "include", "node_modules", "@rbxts", "roact", "src", "ts")
return function()
	it("should evaluate JSX attribute prerequisites in order", function()
		local values = { 1, 2, 3 }
		local _fn = Roact.jsx
		-- ▼ Array.pop ▼
		local _length = #values
		local _result = values[_length]
		values[_length] = nil
		-- ▲ Array.pop ▲
		local _attributes = {
			LayoutOrder = _result,
		}
		-- ▼ Array.pop ▼
		local _length_1 = #values
		local _result_1 = values[_length_1]
		values[_length_1] = nil
		-- ▲ Array.pop ▲
		_attributes.ZIndex = _result_1
		local element = _fn("frame", _attributes)
		local props = element.props
		expect(props.LayoutOrder).to.equal(3)
		expect(props.ZIndex).to.equal(2)
		expect(table.concat(values, ",")).to.equal("1")
	end)
	it("should evaluate conditional JSX spreads once", function()
		local calls = 0
		local function props(enabled)
			calls += 1
			return enabled and {
				LayoutOrder = 3,
			}
		end
		local _fn = Roact.jsx
		local _attributes = {
			ZIndex = 2,
		}
		local _attribute = props(true)
		if _attribute then
			for _k, _v in _attribute do
				_attributes[_k] = _v
			end
		end
		local enabled = _fn("frame", _attributes)
		local _fn_1 = Roact.jsx
		local _attributes_1 = {
			ZIndex = 4,
		}
		local _attribute_1 = props(false)
		if _attribute_1 then
			for _k, _v in _attribute_1 do
				_attributes_1[_k] = _v
			end
		end
		local disabled = _fn_1("frame", _attributes_1)
		expect((enabled.props).LayoutOrder).to.equal(3)
		expect((disabled.props).LayoutOrder).to.equal(nil)
		expect((disabled.props).ZIndex).to.equal(4)
		expect(calls).to.equal(2)
	end)
	it("should preserve child prerequisites in shorthand fragments", function()
		local values = { 1, 2 }
		local _fn = Roact.jsx
		local _exp = Roact.Fragment
		local _fn_1 = Roact.jsx
		local _attributes = {
			Key = "Child",
		}
		-- ▼ Array.pop ▼
		local _length = #values
		local _result = values[_length]
		values[_length] = nil
		-- ▲ Array.pop ▲
		_attributes.LayoutOrder = _result
		local fragment = (_fn(_exp, nil, _fn_1("frame", _attributes)))
		local children = fragment.elements
		expect((children.Child.props).LayoutOrder).to.equal(2)
		expect(table.concat(values, ",")).to.equal("1")
	end)
end
