import { Prisma, LoanStatus } from '@prisma/client';

export class Loan implements Prisma.LoanCreateInput {
  id: string;
  user: Prisma.UserCreateNestedOneWithoutLoansInput;
  userId: string;
  amount: number;
  interestRate: number;
  term: number;
  status: LoanStatus;
  createdAt: Date;
  updatedAt: Date;
}
