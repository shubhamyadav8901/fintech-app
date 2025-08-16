import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateLoanDto } from './dto/create-loan.dto';
import { UpdateLoanDto } from './dto/update-loan.dto';
import { PrismaService } from '../prisma/prisma.service';
import { LoanStatus, TransactionType } from '@prisma/client';

@Injectable()
export class LoanService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createLoanDto: CreateLoanDto) {
    const interestRate = 0.05; // 5% interest rate
    const loan = await this.prisma.loan.create({
      data: {
        ...createLoanDto,
        interestRate,
        status: LoanStatus.PENDING,
      },
    });
    return loan;
  }

  async findAll() {
    return this.prisma.loan.findMany();
  }

  async findOne(id: string) {
    const loan = await this.prisma.loan.findUnique({
      where: { id },
    });
    if (!loan) {
      throw new NotFoundException(`Loan with ID ${id} not found`);
    }
    return loan;
  }

  async update(id: string, updateLoanDto: UpdateLoanDto) {
    const { status } = updateLoanDto;

    return this.prisma.$transaction(async (prisma) => {
      const loan = await prisma.loan.update({
        where: { id },
        data: { status },
      });

      if (status === LoanStatus.APPROVED) {
        const userAccounts = await prisma.account.findMany({
          where: { userId: loan.userId },
        });

        if (userAccounts.length === 0) {
          throw new NotFoundException(
            `No accounts found for user with ID ${loan.userId}`,
          );
        }
        const primaryAccount = userAccounts[0];

        await prisma.account.update({
          where: { id: primaryAccount.id },
          data: { balance: { increment: loan.amount } },
        });

        await prisma.transaction.create({
          data: {
            accountId: primaryAccount.id,
            amount: loan.amount,
            type: TransactionType.DEPOSIT,
          },
        });
      }

      return loan;
    });
  }

  async remove(id: string) {
    // In a real application, you might not want to delete loans,
    // but rather mark them as inactive.
    await this.prisma.loan.delete({
      where: { id },
    });
    return { message: 'Loan deleted successfully' };
  }
}
