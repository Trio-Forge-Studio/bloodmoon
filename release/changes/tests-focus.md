### New

- **`bloodmoon test`: a `TextBox` can take the focus.** `CaptureFocus`, `ReleaseFocus`, `IsFocused`, `Focused`, `FocusLost`, the cursor and the
  selection work, and so do `GetFocusedTextBox`, `TextBoxFocused` and `TextBoxFocusReleased` of `UserInputService`.
- **`bloodmoon test`: `GuiService.TopbarInset` and `GuiService:GetGuiInset()` work.**

### Fixed

#### `bloodmoon test`

- **`GuiService.SelectedObject` is nil once that object is destroyed or leaves the game.** It stayed what it was.
