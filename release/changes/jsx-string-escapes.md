### Fixed

#### Lists, maps, sets and strings

- **A JSX string with a space after the `=`**, as in `<Frame Text= "C:\new" />`, has no escapes. It was `C:`, a new line and `ew`, as with roblox-ts;
  it is `C:\new` now, as without the space.
