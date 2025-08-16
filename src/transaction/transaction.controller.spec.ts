import { Test, TestingModule } from '@nestjs/testing';
import { TransactionController } from './transaction.controller';
import { TransactionService } from './transaction.service';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTransactionDto } from './dto/create-transaction.dto';
import { TransactionType } from '@prisma/client';
import { NotFoundException } from '@nestjs/common';

const mockTransactionService = {
  create: jest.fn(),
  findAll: jest.fn(),
  findOne: jest.fn(),
};

describe('TransactionController', () => {
  let controller: TransactionController;
  let service: typeof mockTransactionService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TransactionController],
      providers: [
        {
          provide: TransactionService,
          useValue: mockTransactionService,
        },
        {
          provide: PrismaService,
          useValue: {},
        },
      ],
    }).compile();

    controller = module.get<TransactionController>(TransactionController);
    service = module.get(TransactionService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('create', () => {
    it('should create a new transaction', async () => {
      const createTransactionDto: CreateTransactionDto = {
        accountId: '1',
        amount: 100,
        type: TransactionType.DEPOSIT,
      };
      const transaction = { ...createTransactionDto, id: '1', createdAt: new Date() };
      service.create.mockResolvedValue(transaction);

      const result = await controller.create(createTransactionDto);
      expect(result).toEqual(transaction);
    });
  });

  describe('findAll', () => {
    it('should return an array of transactions', async () => {
      const transactions = [
        { id: '1', accountId: '1', amount: 1, type: TransactionType.DEPOSIT, createdAt: new Date() },
        { id: '2', accountId: '2', amount: 2, type: TransactionType.WITHDRAWAL, createdAt: new Date() },
      ];
      service.findAll.mockResolvedValue(transactions);

      const result = await controller.findAll();
      expect(result).toEqual(transactions);
    });
  });

  describe('findOne', () => {
    it('should return a single transaction', async () => {
      const transaction = { id: '1', accountId: '1', amount: 1, type: TransactionType.DEPOSIT, createdAt: new Date() };
      service.findOne.mockResolvedValue(transaction);

      const result = await controller.findOne('1');
      expect(result).toEqual(transaction);
    });

    it('should throw not found exception if transaction not found', async () => {
        service.findOne.mockResolvedValue(null);
        await expect(controller.findOne('1')).rejects.toThrow(new NotFoundException('Transaction with ID 1 not found'));
    });
  });
});
