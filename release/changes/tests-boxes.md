### New

- **`bloodmoon test`: `ResetPropertyToDefault` works.** React calls it when a property is no longer given.
- **`bloodmoon test`: `CursorPosition` and `SelectionStart` of a `TextBox` can be read.** They keep what is set, as in Studio.

### Fixed

#### `bloodmoon test`

- **Nothing fires when a property gets the value it already has**, also for the first time: `sound.SoundId = ""` on a new `Sound` fired `Changed`.
