import { Module } from '@nestjs/common';
import { DebitCardService } from './debit-card.service';
import { DebitCardController } from './debit-card.controller';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [DebitCardController],
  providers: [DebitCardService],
})
export class DebitCardModule {}
