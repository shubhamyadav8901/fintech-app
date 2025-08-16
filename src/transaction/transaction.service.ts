import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateTransactionDto } from './dto/create-transaction.dto';
import { PrismaService } from '../prisma/prisma.service';
import { TransactionType } from '@prisma/client';

@Injectable()
export class TransactionService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createTransactionDto: CreateTransactionDto) {
    const { accountId, amount, type } = createTransactionDto;

    return this.prisma.$transaction(async (prisma) => {
      const account = await prisma.account.findUnique({
        where: { id: accountId },
      });

      if (!account) {
        throw new NotFoundException(`Account with ID ${accountId} not found`);
      }

      let newBalance;
      if (type === TransactionType.DEPOSIT) {
        newBalance = account.balance + amount;
      } else {
        if (account.balance < amount) {
          throw new Error('Insufficient funds');
        }
        newBalance = account.balance - amount;
      }

      await prisma.account.update({
        where: { id: accountId },
        data: { balance: newBalance },
      });

      const transaction = await prisma.transaction.create({
        data: {
          accountId,
          amount,
          type,
        },
      });

      return transaction;
    });
  }

  async findAll() {
    return this.prisma.transaction.findMany();
  }

  async findOne(id: string) {
    const transaction = await this.prisma.transaction.findUnique({
      where: { id },
    });
    if (!transaction) {
      throw new NotFoundException(`Transaction with ID ${id} not found`);
    }
    return transaction;
  }
}
