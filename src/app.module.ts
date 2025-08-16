import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './user/user.module';
import { AccountModule } from './account/account.module';
import { TransactionModule } from './transaction/transaction.module';
import { LoanModule } from './loan/loan.module';
import { CreditCardModule } from './credit-card/credit-card.module';
import { DebitCardModule } from './debit-card/debit-card.module';

@Module({
  imports: [UserModule, AccountModule, TransactionModule, LoanModule, CreditCardModule, DebitCardModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
