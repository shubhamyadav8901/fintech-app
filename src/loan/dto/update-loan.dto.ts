import { IsEnum, IsNotEmpty } from 'class-validator';
import { LoanStatus } from '@prisma/client';

export class UpdateLoanDto {
  @IsEnum(LoanStatus)
  @IsNotEmpty()
  status: LoanStatus;
}
