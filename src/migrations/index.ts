import * as migration_20261228_191105_init from './20261228_191105_init';
import * as migration_20261231_203820_menus from './20261231_203820_menus';

export const migrations = [
  {
    up: migration_20261228_191105_init.up,
    down: migration_20261228_191105_init.down,
    name: '20261228_191105_init',
  },
  {
    up: migration_20261231_203820_menus.up,
    down: migration_20261231_203820_menus.down,
    name: '20261231_203820_menus'
  },
];
