import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateDebitCardDto } from './dto/create-debit-card.dto';
import { UpdateDebitCardDto } from './dto/update-debit-card.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class DebitCardService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createDebitCardDto: CreateDebitCardDto) {
    const { accountId } = createDebitCardDto;

    const account = await this.prisma.account.findUnique({
      where: { id: accountId },
      include: { user: true },
    });

    if (!account) {
      throw new NotFoundException(`Account with ID ${accountId} not found`);
    }

    const cardNumber = Math.random().toString().slice(2, 18);
    const expirationDate = '12/28'; // Should be generated more robustly
    const cvv = Math.random().toString().slice(2, 5);
    const cardholderName = `${account.user.firstName} ${account.user.lastName}`;

    const debitCard = await this.prisma.debitCard.create({
      data: {
        accountId,
        cardNumber,
        expirationDate,
        cvv,
        cardholderName,
      },
    });

    return debitCard;
  }

  async findAll() {
    return this.prisma.debitCard.findMany();
  }

  async findOne(id: string) {
    const debitCard = await this.prisma.debitCard.findUnique({
      where: { id },
    });
    if (!debitCard) {
      throw new NotFoundException(`Debit card with ID ${id} not found`);
    }
    return debitCard;
  }

  async update(id: string, updateDebitCardDto: UpdateDebitCardDto) {
    return this.prisma.debitCard.update({
      where: { id },
      data: updateDebitCardDto,
    });
  }

  async remove(id: string) {
    await this.prisma.debitCard.delete({
      where: { id },
    });
    return { message: 'Debit card deleted successfully' };
  }
}
