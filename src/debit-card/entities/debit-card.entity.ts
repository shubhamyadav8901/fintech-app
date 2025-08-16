import { Prisma } from '@prisma/client';

export class DebitCard implements Prisma.DebitCardCreateInput {
  id: string;
  account: Prisma.AccountCreateNestedOneWithoutDebitCardsInput;
  accountId: string;
  cardNumber: string;
  cardholderName: string;
  expirationDate: string;
  cvv: string;
  createdAt: Date;
  updatedAt: Date;
}
