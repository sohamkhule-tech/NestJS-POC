import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigType } from '@nestjs/config';

import databaseConfig from '../config/database.config.js';

@Module({
  imports: [
    ConfigModule.forFeature(databaseConfig),

    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [databaseConfig.KEY],

      useFactory: (config: ConfigType<typeof databaseConfig>) => ({
        ...config,
      }),
    }),
  ],
})
export class DatabaseModule {}