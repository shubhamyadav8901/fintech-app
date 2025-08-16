import { PartialType } from '@nestjs/mapped-types';
import { CreateDebitCardDto } from './create-debit-card.dto';

export class UpdateDebitCardDto extends PartialType(CreateDebitCardDto) {}
