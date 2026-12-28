import * as migration_20260821_154149 from './20260821_154149';
import * as migration_20261022_152109_ba_1_7_3_account_issuer_optional from './20261022_152109_ba_1_7_3_account_issuer_optional';
import * as migration_20261209_195503_payload_3_94 from './20261209_195503_payload_3_94';
import * as migration_20261209_195620_experiments from './20261209_195620_experiments';
import * as migration_20261224_034207_forms from './20261224_034207_forms';
import * as migration_20261228_190558_forms_0_2 from './20261228_190558_forms_0_2';

export const migrations = [
  {
    up: migration_20260821_154149.up,
    down: migration_20260821_154149.down,
    name: '20260821_154149',
  },
  {
    up: migration_20261022_152109_ba_1_7_3_account_issuer_optional.up,
    down: migration_20261022_152109_ba_1_7_3_account_issuer_optional.down,
    name: '20261022_152109_ba_1_7_3_account_issuer_optional',
  },
  {
    up: migration_20261209_195503_payload_3_94.up,
    down: migration_20261209_195503_payload_3_94.down,
    name: '20261209_195503_payload_3_94',
  },
  {
    up: migration_20261209_195620_experiments.up,
    down: migration_20261209_195620_experiments.down,
    name: '20261209_195620_experiments',
  },
  {
    up: migration_20261224_034207_forms.up,
    down: migration_20261224_034207_forms.down,
    name: '20261224_034207_forms',
  },
  {
    up: migration_20261228_190558_forms_0_2.up,
    down: migration_20261228_190558_forms_0_2.down,
    name: '20261228_190558_forms_0_2'
  },
];
