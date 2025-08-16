import { Prisma, TransactionType } from '@prisma/client';

export class Transaction implements Prisma.TransactionCreateInput {
  id: string;
  account: Prisma.AccountCreateNestedOneWithoutTransactionsInput;
  accountId: string;
  amount: number;
  type: TransactionType;
  createdAt: Date;
}
