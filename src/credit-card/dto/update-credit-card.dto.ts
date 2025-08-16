import { IsNumber, IsOptional } from 'class-validator';

export class UpdateCreditCardDto {
  @IsNumber()
  @IsOptional()
  creditLimit?: number;
}
