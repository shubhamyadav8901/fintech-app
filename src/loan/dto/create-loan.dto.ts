import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class CreateLoanDto {
  @ApiProperty({ example: 'cuid' })
  @IsString()
  @IsNotEmpty()
  userId: string;

  @ApiProperty({ example: 5000 })
  @IsNumber()
  @IsNotEmpty()
  amount: number;

  @ApiProperty({ example: 12 })
  @IsNumber()
  @IsNotEmpty()
  term: number;
}
