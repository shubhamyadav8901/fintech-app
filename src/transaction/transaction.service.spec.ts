import { Test, TestingModule } from '@nestjs/testing';
import { TransactionService } from './transaction.service';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTransactionDto } from './dto/create-transaction.dto';
import { TransactionType } from '@prisma/client';
import { NotFoundException } from '@nestjs/common';

const mockPrismaService = {
  transaction: {
    create: jest.fn(),
    findMany: jest.fn(),
    findUnique: jest.fn(),
  },
  account: {
    findUnique: jest.fn(),
    update: jest.fn(),
  },
  $transaction: jest.fn().mockImplementation(async (callback) => {
    return await callback(mockPrismaService);
  }),
};

describe('TransactionService', () => {
  let service: TransactionService;
  let prisma: typeof mockPrismaService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TransactionService,
        {
          provide: PrismaService,
          useValue: mockPrismaService,
        },
      ],
    }).compile();

    service = module.get<TransactionService>(TransactionService);
    prisma = module.get(PrismaService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('should create a new transaction and update account balance for deposit', async () => {
      const createTransactionDto: CreateTransactionDto = {
        accountId: '1',
        amount: 100,
        type: TransactionType.DEPOSIT,
      };
      const account = { id: '1', balance: 1000, userId: '1', accountNumber: '1', createdAt: new Date(), updatedAt: new Date() };
      const transaction = { ...createTransactionDto, id: '1', createdAt: new Date() };

      prisma.account.findUnique.mockResolvedValue(account);
      prisma.account.update.mockResolvedValue({ ...account, balance: 1100 });
      prisma.transaction.create.mockResolvedValue(transaction);

      const result = await service.create(createTransactionDto);
      expect(result).toEqual(transaction);
    });

    it('should create a new transaction and update account balance for withdrawal', async () => {
        const createTransactionDto: CreateTransactionDto = {
          accountId: '1',
          amount: 100,
          type: TransactionType.WITHDRAWAL,
        };
        const account = { id: '1', balance: 1000, userId: '1', accountNumber: '1', createdAt: new Date(), updatedAt: new Date() };
        const transaction = { ...createTransactionDto, id: '1', createdAt: new Date() };

        prisma.account.findUnique.mockResolvedValue(account);
        prisma.account.update.mockResolvedValue({ ...account, balance: 900 });
        prisma.transaction.create.mockResolvedValue(transaction);

        const result = await service.create(createTransactionDto);
        expect(result).toEqual(transaction);
      });

    it('should throw error for withdrawal with insufficient funds', async () => {
        const createTransactionDto: CreateTransactionDto = {
            accountId: '1',
            amount: 1100,
            type: TransactionType.WITHDRAWAL,
        };
        const account = { id: '1', balance: 1000, userId: '1', accountNumber: '1', createdAt: new Date(), updatedAt: new Date() };

        prisma.account.findUnique.mockResolvedValue(account);

        await expect(service.create(createTransactionDto)).rejects.toThrow('Insufficient funds');
    });

    it('should throw not found exception if account does not exist', async () => {
        const createTransactionDto: CreateTransactionDto = {
            accountId: '1',
            amount: 100,
            type: TransactionType.DEPOSIT,
        };

        prisma.account.findUnique.mockResolvedValue(null);

        await expect(service.create(createTransactionDto)).rejects.toThrow(new NotFoundException('Account with ID 1 not found'));
    });
  });

  describe('findAll', () => {
    it('should return an array of transactions', async () => {
      const transactions = [
        { id: '1', accountId: '1', amount: 1, type: TransactionType.DEPOSIT, createdAt: new Date() },
        { id: '2', accountId: '2', amount: 2, type: TransactionType.WITHDRAWAL, createdAt: new Date() },
      ];
      prisma.transaction.findMany.mockResolvedValue(transactions);

      const result = await service.findAll();
      expect(result).toEqual(transactions);
    });
  });

  describe('findOne', () => {
    it('should return a single transaction', async () => {
      const transaction = { id: '1', accountId: '1', amount: 1, type: TransactionType.DEPOSIT, createdAt: new Date() };
      prisma.transaction.findUnique.mockResolvedValue(transaction);

      const result = await service.findOne('1');
      expect(result).toEqual(transaction);
    });

    it('should throw not found exception if transaction does not exist', async () => {
        prisma.transaction.findUnique.mockResolvedValue(null);

        await expect(service.findOne('1')).rejects.toThrow(new NotFoundException('Transaction with ID 1 not found'));
    });
  });
});
