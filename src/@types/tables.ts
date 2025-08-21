import { Knex } from 'knex';

declare module 'knex/types/tables.js' {
  interface Tables {
    users: {
      id: number;
      name: string;
      created_at: string;
      session_id: string;
    };
    meals: {
      id: number;
      user_id: number;
      name: string;
      description: string;
      is_on_diet: boolean;
      datetime: string;
      created_at: string;
    };
  }
}