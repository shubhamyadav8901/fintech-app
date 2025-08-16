import { Prisma } from '@prisma/client';

export class CreditCard implements Prisma.CreditCardCreateInput {
  id: string;
  account: Prisma.AccountCreateNestedOneWithoutCreditCardsInput;
  accountId: string;
  cardNumber: string;
  cardholderName: string;
  expirationDate: string;
  cvv: string;
  creditLimit: number;
  availableCredit: number;
  createdAt: Date;
  updatedAt: Date;
}
