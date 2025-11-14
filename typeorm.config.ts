// typeorm.config.ts
import { DataSource } from 'typeorm';
import { Customer } from './src/customers/customer.entity';
import { Product } from './src/products/products.entity';

export const AppDataSource = new DataSource({
  type: 'mysql',
  host: 'localhost',
  port: 3306,
  username: 'root',
  password: '',
  database: 'curso',
  entities: [Customer, Product],
  migrations: ['src/migrations/*.ts'], // para desenvolvimento
  synchronize: false,
  logging: true,
});
