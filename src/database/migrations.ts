import { Logger } from '../monitoring/logger';

export interface Migration {
  version: number;
  description: string;
  script: () => void;
}

export class DatabaseMigrationManager {
  private static migrationsList: Migration[] = [
    {
      version: 1,
      description: 'Initialize primary system schema structures and indexes',
      script: () => {
        // Migration logic for initial setups if storage is unversioned
        Logger.info('Database Migration: Running V1 Initialize schema...');
      },
    },
    {
      version: 2,
      description: 'Add dynamic security token indexing indexes',
      script: () => {
        Logger.info('Database Migration: Running V2 Add security token indexes...');
      },
    }
  ];

  static runMigrations() {
    const currentVersionKey = 'gai_db_migration_version';
    const currentVersion = Number(localStorage.getItem(currentVersionKey) || '0');

    this.migrationsList.forEach((migration) => {
      if (migration.version > currentVersion) {
        Logger.info(`Applying Database Migration [v${migration.version}]: ${migration.description}`);
        try {
          migration.script();
          localStorage.setItem(currentVersionKey, String(migration.version));
        } catch (err) {
          Logger.error(`Database Migration failed on version ${migration.version}`, err);
          throw err;
        }
      }
    });
  }
}
