import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DeleteResult } from 'typeorm';
import { Customer } from './customer.entity';
import { UpsertDTO } from './dto/upsert.dto';

@Injectable()
export class CustomersService {
  constructor(
    @InjectRepository(Customer)
    private readonly customersRepository: Repository<Customer>,
  ) {}

  async findAll(): Promise<Customer[]> {
    return this.customersRepository.find();
  }

  async create(customer: UpsertDTO): Promise<Customer> {
    const newCustomer = this.customersRepository.create(customer);
    return this.customersRepository.save(newCustomer);
  }

  async update(id: number, customer: UpsertDTO): Promise<Customer | null> {
    await this.customersRepository.update(id, customer);
    return this.customersRepository.findOne({ where: { id } });
  }

  async remove(id: number): Promise<boolean> {
    const result: DeleteResult = await this.customersRepository.delete(id);
    return (result.affected ?? 0) > 0;
  }
}
