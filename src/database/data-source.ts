import 'dotenv/config';
import { DataSource } from 'typeorm';
import { User } from '../users/entities/users.entity.js';

function getRequiredEnv(key: string): string {
  const value = process.env[key];

  if (!value) {
    throw new Error(`Missing environment variable: ${key}`);
  }

  return value;
}

const AppDataSource = new DataSource({
  type: 'postgres',
  host: getRequiredEnv('DB_HOST'),
  port: Number(process.env.DB_PORT ?? 5432),
  username: getRequiredEnv('DB_USERNAME'),
  password: getRequiredEnv('DB_PASSWORD'),
  database: getRequiredEnv('DB_DATABASE'),

  entities: [User],
  migrations: ['src/database/migrations/*.ts'],

  synchronize: false,
});

export default AppDataSource;
