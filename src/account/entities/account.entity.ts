import { Prisma } from '@prisma/client';

export class Account implements Prisma.AccountCreateInput {
  id: string;
  user: Prisma.UserCreateNestedOneWithoutAccountsInput;
  userId: string;
  accountNumber: string;
  balance: number;
  createdAt: Date;
  updatedAt: Date;
}
