// customers/customers.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm'; // Não esquecer de importar o TypeOrmModule
import { Customer } from './customer.entity'; // A entidade
import { CustomersController } from './customers.controller'; // O controlador
import { CustomersService } from './customers.service'; // O serviço

@Module({
  imports: [
    TypeOrmModule.forFeature([Customer]), // Registro do repositório de Customer
  ],
  controllers: [CustomersController], // Controlador do módulo
  providers: [CustomersService], // Serviço do módulo
})
export class CustomersModule {}
