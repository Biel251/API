// customers/customers.controller.ts
import { Body, Controller, Get, Post, Put, Param, Delete, NotFoundException, ParseIntPipe } from '@nestjs/common';
import { CustomersService } from './customers.service';
import { UpsertDTO } from './dto/upsert.dto';
import { Customer } from './customer.entity';

@Controller('customers')
export class CustomersController {
  constructor(private readonly customersService: CustomersService) {}

  @Get()
  async showAll(): Promise<Customer[]> {
    return this.customersService.findAll();
  }

  @Post()
  async create(@Body() bodyCustomer: UpsertDTO): Promise<Customer> {
    return this.customersService.create(bodyCustomer);
  }

  @Put(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() customer: UpsertDTO,
  ): Promise<Customer> {
    const updatedCustomer = await this.customersService.update(id, customer);
    if (!updatedCustomer) {
      throw new NotFoundException(`Cliente com id ${id} não encontrado!`);
    }
    return updatedCustomer;
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number) {
    const result = await this.customersService.remove(id);
    if (!result) {
      throw new NotFoundException(`Cliente com id ${id} não encontrado!`);
    }
    return { message: `Cliente com id ${id} foi removido com sucesso!` };
  }
}
