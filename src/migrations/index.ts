import * as migration_20261228_191105_init from './20261228_191105_init';
import * as migration_20261231_203820_menus from './20261231_203820_menus';
import * as migration_20270101_045902_row_ids from './20270101_045902_row_ids';
import * as migration_20270101_045907_sizes_to_variants from './20270101_045907_sizes_to_variants';
import * as migration_20270101_045946_payload_4 from './20270101_045946_payload_4';

export const migrations = [
  {
    up: migration_20261228_191105_init.up,
    down: migration_20261228_191105_init.down,
    name: '20261228_191105_init',
  },
  {
    up: migration_20261231_203820_menus.up,
    down: migration_20261231_203820_menus.down,
    name: '20261231_203820_menus',
  },
  {
    up: migration_20270101_045902_row_ids.up,
    down: migration_20270101_045902_row_ids.down,
    name: '20270101_045902_row_ids',
  },
  {
    up: migration_20270101_045907_sizes_to_variants.up,
    down: migration_20270101_045907_sizes_to_variants.down,
    name: '20270101_045907_sizes_to_variants',
  },
  {
    up: migration_20270101_045946_payload_4.up,
    down: migration_20270101_045946_payload_4.down,
    name: '20270101_045946_payload_4'
  },
];
