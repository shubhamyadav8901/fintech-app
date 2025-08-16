import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class CreateDebitCardDto {
  @ApiProperty({ example: 'cuid' })
  @IsString()
  @IsNotEmpty()
  accountId: string;
}
