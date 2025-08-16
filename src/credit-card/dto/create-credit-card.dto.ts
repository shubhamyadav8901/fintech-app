import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class CreateCreditCardDto {
  @ApiProperty({ example: 'cuid' })
  @IsString()
  @IsNotEmpty()
  accountId: string;

  @ApiProperty({ example: 10000 })
  @IsNumber()
  @IsNotEmpty()
  creditLimit: number;
}
