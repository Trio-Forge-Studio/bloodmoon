### Fixed

#### Types and errors

- **"Excessive complexity comparing types" (TS2859) comes on every number of cores, or on none.** Close to the limit, one core could
  refuse a program that several cores took. It is also told where the comparison is made while the Luau is written: there the answer
  was "does not fit" without a word, and the Luau could be wrong.
