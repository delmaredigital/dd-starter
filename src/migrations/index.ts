import * as migration_20260821_154149 from './20260821_154149';
import * as migration_20261022_152109_ba_1_7_3_account_issuer_optional from './20261022_152109_ba_1_7_3_account_issuer_optional';

export const migrations = [
  {
    up: migration_20260821_154149.up,
    down: migration_20260821_154149.down,
    name: '20260821_154149',
  },
  {
    up: migration_20261022_152109_ba_1_7_3_account_issuer_optional.up,
    down: migration_20261022_152109_ba_1_7_3_account_issuer_optional.down,
    name: '20261022_152109_ba_1_7_3_account_issuer_optional'
  },
];
