import * as migration_20261228_191105_init from './20261228_191105_init';

export const migrations = [
  {
    up: migration_20261228_191105_init.up,
    down: migration_20261228_191105_init.down,
    name: '20261228_191105_init'
  },
];
