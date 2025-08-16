import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class CreateAccountDto {
  @ApiProperty({ example: 'cuid' })
  @IsString()
  @IsNotEmpty()
  userId: string;

  @ApiProperty({ example: 1000 })
  @IsNumber()
  @IsNotEmpty()
  balance: number;
}
