import { Injectable } from '@nestjs/common';
import { CreateAccountDto } from './dto/create-account.dto';
import { UpdateAccountDto } from './dto/update-account.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AccountService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createAccountDto: CreateAccountDto) {
    const accountNumber = Math.random().toString().slice(2, 12);
    const account = await this.prisma.account.create({
      data: {
        ...createAccountDto,
        accountNumber,
      },
    });
    return account;
  }

  async findAll() {
    return this.prisma.account.findMany();
  }

  async findOne(id: string) {
    return this.prisma.account.findUnique({
      where: { id },
    });
  }

  async update(id: string, updateAccountDto: UpdateAccountDto) {
    return this.prisma.account.update({
      where: { id },
      data: updateAccountDto,
    });
  }

  async remove(id: string) {
    await this.prisma.account.delete({
      where: { id },
    });
    return { message: 'Account deleted successfully' };
  }
}
