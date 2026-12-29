### Before you update

- **A function that uses more than 200 variables of the functions around it is now an error.** Its file built without
  a word before, and Luau didn't load it.

### Fixed

#### Functions and classes

- **A function that uses more than 200 variables of the functions around it is an error at the build**, at the one too many. Move a
  part of it into a function outside, or put several variables into one table.
