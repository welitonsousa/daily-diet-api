import knex from 'knex'
import { env } from '../src/env.ts'


export const config = {
  client: env.DATABASE_CLIENT,
  connection: env.DATABASE_CLIENT == 'pg' ? env.DATABASE_URL : {
    filename: env.DATABASE_URL
  },
  migrations: {
    extension: 'ts',
    directory: './database/migrations',
  },
  useNullAsDefault: true,
}

export const db = knex.knex(config)