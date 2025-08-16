import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCreditCardDto } from './dto/create-credit-card.dto';
import { UpdateCreditCardDto } from './dto/update-credit-card.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class CreditCardService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createCreditCardDto: CreateCreditCardDto) {
    const { accountId, creditLimit } = createCreditCardDto;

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

    const creditCard = await this.prisma.creditCard.create({
      data: {
        accountId,
        creditLimit,
        availableCredit: creditLimit,
        cardNumber,
        expirationDate,
        cvv,
        cardholderName,
      },
    });

    return creditCard;
  }

  async findAll() {
    return this.prisma.creditCard.findMany();
  }

  async findOne(id: string) {
    const creditCard = await this.prisma.creditCard.findUnique({
      where: { id },
    });
    if (!creditCard) {
      throw new NotFoundException(`Credit card with ID ${id} not found`);
    }
    return creditCard;
  }

  async update(id: string, updateCreditCardDto: UpdateCreditCardDto) {
    return this.prisma.creditCard.update({
      where: { id },
      data: updateCreditCardDto,
    });
  }

  async remove(id: string) {
    await this.prisma.creditCard.delete({
      where: { id },
    });
    return { message: 'Credit card deleted successfully' };
  }
}
